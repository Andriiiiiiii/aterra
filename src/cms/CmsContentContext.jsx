import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import {
  createCertificate,
  createPartner,
  createService,
  createTeamMember,
  createVacancy,
  getDefaultCmsContent,
  normalizeCmsContent,
} from "./cmsContent";
import { apiLoadContent, apiSaveContent } from "./cmsApi";

const CmsContentContext = createContext(null);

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

export function CmsContentProvider({ children, onUnauthorized = () => {}, editable = false }) {
  const [content, setContentState] = useState(() => getDefaultCmsContent());
  const [loadState, setLoadState] = useState("loading"); // loading | ready | error
  const [saveState, setSaveState] = useState("idle"); // idle | pending | saving | saved | error
  const [saveError, setSaveError] = useState("");
  const pendingSaveRef = useRef(null);
  const isDirtyRef = useRef(false);
  const unauthorizedHandledRef = useRef(false);

  const handleUnauthorized = useCallback(() => {
    if (unauthorizedHandledRef.current) return;
    unauthorizedHandledRef.current = true;
    setLoadState("unauthorized");
    onUnauthorized();
  }, [onUnauthorized]);

  useEffect(() => {
    apiLoadContent().then((result) => {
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
      setLoadState("ready");
    });
  }, [editable, handleUnauthorized]);

  const setContent = useCallback((nextContent) => {
    setContentState((current) => {
      const next = typeof nextContent === "function" ? nextContent(current) : nextContent;
      isDirtyRef.current = true;
      return next;
    });
  }, []);

  useEffect(() => {
    if (!editable || loadState !== "ready" || !isDirtyRef.current) return;
    isDirtyRef.current = false;
    setSaveState("pending");
    setSaveError("");

    if (pendingSaveRef.current) clearTimeout(pendingSaveRef.current);
    pendingSaveRef.current = setTimeout(() => {
      setSaveState("saving");
      apiSaveContent(content)
        .then((result) => {
          if (result.unauthorized) {
            handleUnauthorized();
            return;
          }
          if (result.error) {
            setSaveState("error");
            setSaveError(result.error);
            return;
          }
          setSaveState("saved");
        })
        .catch((err) => {
          console.error("Failed to save CMS content:", err);
          setSaveState("error");
          setSaveError("Не удалось сохранить изменения.");
        });
    }, 600);

    return () => {
      if (pendingSaveRef.current) clearTimeout(pendingSaveRef.current);
    };
  }, [content, editable, handleUnauthorized, loadState]);

  const value = {
    ...content,
    hasPersistedContent: loadState === "ready",
    loadState,
    saveState,
    saveError,
    setContent,
    addService() {
      setContent((c) => ({ ...c, services: [...c.services, createService()] }));
    },
    updateService(serviceId, patch) {
      setContent((c) => ({ ...c, services: updateItem(c.services, serviceId, patch) }));
    },
    removeService(serviceId) {
      setContent((c) => ({ ...c, services: c.services.filter((s) => s.id !== serviceId) }));
    },
    moveService(serviceId, direction) {
      setContent((c) => ({ ...c, services: moveItem(c.services, serviceId, direction) }));
    },
    updateVacanciesIntro(vacanciesIntro) {
      setContent((c) => ({ ...c, vacanciesIntro }));
    },
    addVacancy() {
      setContent((c) => ({ ...c, vacancies: [...c.vacancies, createVacancy()] }));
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
      setContent((c) => ({ ...c, partners: [...c.partners, createPartner()] }));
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
      setContent((c) => ({ ...c, teamMembers: [...c.teamMembers, createTeamMember()] }));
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
      setContent((c) => ({ ...c, certificates: [...c.certificates, createCertificate()] }));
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
