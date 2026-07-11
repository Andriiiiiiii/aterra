import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import {
  createCertificate,
  CMS_COLLECTION_LIMITS,
  createPartner,
  createService,
  createTeamMember,
  createVacancy,
  getDefaultCmsContent,
  normalizeCmsContent,
} from "./cmsContent";
import { apiDeleteImage, apiLoadContent, apiSaveContent } from "./cmsApi";

const CmsContentContext = createContext(null);
const NOOP = () => {};

function moveItem(collection, itemId, direction) {
  const currentIndex = collection.findIndex((item) => item.id === itemId);
  const nextIndex = currentIndex + direction;
  if (currentIndex < 0 || nextIndex < 0 || nextIndex >= collection.length) {
    return collection;
  }
  const nextCollection = [...collection];
  const [item] = nextCollection.splice(currentIndex, 1);
  nextCollection.splice(nextIndex, 0, item);
  return nextCollection;
}

function updateItem(collection, itemId, patch) {
  return collection.map((item) => (
    item.id === itemId ? { ...item, ...patch } : item
  ));
}

function collectCmsUploadSources(value, sources = new Set()) {
  if (typeof value === "string") {
    if (/^\/cms-uploads\/[a-f0-9]{32}\.webp$/.test(value)) sources.add(value);
    return sources;
  }
  if (Array.isArray(value)) {
    value.forEach((item) => collectCmsUploadSources(item, sources));
  } else if (value && typeof value === "object") {
    Object.values(value).forEach((item) => collectCmsUploadSources(item, sources));
  }
  return sources;
}

export function CmsContentProvider({ children, onUnauthorized = NOOP, editable = false }) {
  const [content, setContentState] = useState(() => getDefaultCmsContent());
  const [loadState, setLoadState] = useState("loading"); // loading | ready | error
  const [saveState, setSaveState] = useState("idle"); // idle | pending | saving | saved | error
  const [saveError, setSaveError] = useState("");
  const [pendingOperationCount, setPendingOperationCount] = useState(0);
  const pendingSaveRef = useRef(null);
  const saveQueueRef = useRef(Promise.resolve());
  const saveVersionRef = useRef(0);
  const revisionRef = useRef("");
  const isDirtyRef = useRef(false);
  const unauthorizedHandledRef = useRef(false);
  const contentRef = useRef(content);
  const pendingOperationsRef = useRef(new Set());
  const pendingImageCleanupRef = useRef(new Set());

  contentRef.current = content;

  const handleUnauthorized = useCallback(() => {
    if (unauthorizedHandledRef.current) return;
    unauthorizedHandledRef.current = true;
    setLoadState("unauthorized");
    onUnauthorized();
  }, [onUnauthorized]);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    apiLoadContent({ signal: controller.signal })
      .then((result) => {
        if (!active) return;
        if (result.unauthorized) {
          if (editable) {
            handleUnauthorized();
          } else {
            setLoadState("ready");
          }
          return;
        }
        if (result.error) {
          setLoadState("error");
          return;
        }
        if (result.data) {
          setContentState(normalizeCmsContent(result.data));
        }
        revisionRef.current = result.revision || "";
        setLoadState("ready");
      })
      .catch((error) => {
        if (!active || error?.name === "AbortError") return;
        console.error("Failed to load CMS content:", error);
        setLoadState("error");
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, [editable, handleUnauthorized]);

  const setContent = useCallback((nextContent) => {
    setContentState((current) => {
      const next = typeof nextContent === "function" ? nextContent(current) : nextContent;
      const currentUploads = collectCmsUploadSources(current);
      const nextUploads = collectCmsUploadSources(next);
      currentUploads.forEach((src) => {
        if (!nextUploads.has(src)) pendingImageCleanupRef.current.add(src);
      });
      isDirtyRef.current = true;
      return next;
    });
  }, []);

  const trackAsyncOperation = useCallback((operation) => {
    const tracked = Promise.resolve(operation);
    pendingOperationsRef.current.add(tracked);
    setPendingOperationCount(pendingOperationsRef.current.size);
    return tracked.finally(() => {
      pendingOperationsRef.current.delete(tracked);
      setPendingOperationCount(pendingOperationsRef.current.size);
    });
  }, []);

  const cleanupRemovedImages = useCallback(async () => {
    const usedSources = collectCmsUploadSources(contentRef.current);
    const candidates = [...pendingImageCleanupRef.current].filter((src) => !usedSources.has(src));
    await Promise.all(candidates.map(async (src) => {
      try {
        await apiDeleteImage(src);
        pendingImageCleanupRef.current.delete(src);
      } catch (error) {
        if (!String(error?.message).includes("still used")) {
          console.warn(`Unable to remove unused CMS image ${src}:`, error);
        }
      }
    }));
  }, []);

  const persistContent = useCallback((snapshot, version) => {
    setSaveState("saving");
    setSaveError("");

    const request = saveQueueRef.current
      .catch(() => {})
      .then(async () => {
        const result = await apiSaveContent(snapshot, revisionRef.current);
        if (result.revision) {
          revisionRef.current = result.revision;
        }
        return result;
      });
    saveQueueRef.current = request;

    return request
      .then((result) => {
        if (result.unauthorized) {
          handleUnauthorized();
          return result;
        }

        if (version !== saveVersionRef.current) {
          return result;
        }

        if (result.error) {
          isDirtyRef.current = true;
          setSaveState("error");
          setSaveError(result.error);
          return result;
        }

        setSaveState("saved");
        void cleanupRemovedImages();
        return result;
      })
      .catch((err) => {
        console.error("Failed to save CMS content:", err);
        if (version === saveVersionRef.current) {
          isDirtyRef.current = true;
          setSaveState("error");
          setSaveError("Не удалось сохранить изменения.");
        }
        return { error: err.message || "Save failed" };
      });
  }, [cleanupRemovedImages, handleUnauthorized]);

  useEffect(() => {
    if (!editable || loadState !== "ready" || !isDirtyRef.current) return;
    isDirtyRef.current = false;
    setSaveState("pending");
    setSaveError("");

    if (pendingSaveRef.current) clearTimeout(pendingSaveRef.current);
    const version = ++saveVersionRef.current;
    pendingSaveRef.current = setTimeout(() => {
      pendingSaveRef.current = null;
      void persistContent(content, version);
    }, 600);

    return () => {
      if (pendingSaveRef.current) clearTimeout(pendingSaveRef.current);
    };
  }, [content, editable, loadState, persistContent]);

  const saveNow = useCallback(async () => {
    if (!editable || loadState !== "ready") {
      return { error: "CMS is not ready" };
    }

    if (pendingOperationsRef.current.size) {
      await Promise.allSettled([...pendingOperationsRef.current]);
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }

    if (pendingSaveRef.current) {
      clearTimeout(pendingSaveRef.current);
      pendingSaveRef.current = null;
    }

    isDirtyRef.current = false;
    const version = ++saveVersionRef.current;
    return persistContent(contentRef.current, version);
  }, [editable, loadState, persistContent]);

  useEffect(() => {
    if (!editable) return undefined;

    const handleBeforeUnload = (event) => {
      if (!["pending", "saving", "error"].includes(saveState)) return;
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [editable, saveState]);

  const value = {
    ...content,
    hasPersistedContent: loadState === "ready",
    loadState,
    saveState,
    saveError,
    saveNow,
    pendingOperationCount,
    trackAsyncOperation,
    setContent,
    addService() {
      setContent((c) => (c.services.length >= CMS_COLLECTION_LIMITS.services
        ? c
        : { ...c, services: [...c.services, createService()] }));
    },
    updateService(serviceId, patch) {
      setContent((c) => ({ ...c, services: updateItem(c.services, serviceId, patch) }));
    },
    removeService(serviceId) {
      setContent((c) => (c.services.length <= 3
        ? c
        : { ...c, services: c.services.filter((s) => s.id !== serviceId) }));
    },
    moveService(serviceId, direction) {
      setContent((c) => ({ ...c, services: moveItem(c.services, serviceId, direction) }));
    },
    updateVacanciesIntro(vacanciesIntro) {
      setContent((c) => ({ ...c, vacanciesIntro }));
    },
    addVacancy() {
      setContent((c) => (c.vacancies.length >= CMS_COLLECTION_LIMITS.vacancies
        ? c
        : { ...c, vacancies: [...c.vacancies, createVacancy()] }));
    },
    updateVacancy(vacancyId, patch) {
      setContent((c) => ({ ...c, vacancies: updateItem(c.vacancies, vacancyId, patch) }));
    },
    removeVacancy(vacancyId) {
      setContent((c) => ({ ...c, vacancies: c.vacancies.filter((v) => v.id !== vacancyId) }));
    },
    moveVacancy(vacancyId, direction) {
      setContent((c) => ({ ...c, vacancies: moveItem(c.vacancies, vacancyId, direction) }));
    },
    updateProject(projectIndex, patch) {
      setContent((c) => ({
        ...c,
        projects: c.projects.map((p, i) => (i === projectIndex ? { ...p, ...patch } : p)),
      }));
    },
    addPartner() {
      setContent((c) => (c.partners.length >= CMS_COLLECTION_LIMITS.partners
        ? c
        : { ...c, partners: [...c.partners, createPartner()] }));
    },
    updatePartner(partnerId, patch) {
      setContent((c) => ({ ...c, partners: updateItem(c.partners, partnerId, patch) }));
    },
    removePartner(partnerId) {
      setContent((c) => ({ ...c, partners: c.partners.filter((p) => p.id !== partnerId) }));
    },
    movePartner(partnerId, direction) {
      setContent((c) => ({ ...c, partners: moveItem(c.partners, partnerId, direction) }));
    },
    addTeamMember() {
      setContent((c) => (c.teamMembers.length >= CMS_COLLECTION_LIMITS.teamMembers
        ? c
        : { ...c, teamMembers: [...c.teamMembers, createTeamMember()] }));
    },
    updateTeamMember(memberId, patch) {
      setContent((c) => ({ ...c, teamMembers: updateItem(c.teamMembers, memberId, patch) }));
    },
    removeTeamMember(memberId) {
      setContent((c) => ({ ...c, teamMembers: c.teamMembers.filter((m) => m.id !== memberId) }));
    },
    moveTeamMember(memberId, direction) {
      setContent((c) => ({ ...c, teamMembers: moveItem(c.teamMembers, memberId, direction) }));
    },
    addCertificate() {
      setContent((c) => (c.certificates.length >= CMS_COLLECTION_LIMITS.certificates
        ? c
        : { ...c, certificates: [...c.certificates, createCertificate()] }));
    },
    updateCertificate(certId, patch) {
      setContent((c) => ({ ...c, certificates: updateItem(c.certificates, certId, patch) }));
    },
    removeCertificate(certId) {
      setContent((c) => ({ ...c, certificates: c.certificates.filter((cert) => cert.id !== certId) }));
    },
    moveCertificate(certId, direction) {
      setContent((c) => ({ ...c, certificates: moveItem(c.certificates, certId, direction) }));
    },
    updateContacts(patch) {
      setContent((c) => ({ ...c, contacts: { ...c.contacts, ...patch } }));
    },
    resetContent() {
      setContent(getDefaultCmsContent());
    },
  };

  return (
    <CmsContentContext.Provider value={value}>
      {children}
    </CmsContentContext.Provider>
  );
}

export function useCmsContent() {
  const context = useContext(CmsContentContext);
  if (!context) throw new Error("useCmsContent must be used within CmsContentProvider");
  return context;
}
