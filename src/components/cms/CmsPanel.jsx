import { useRef, useState } from "react";
import { useCmsContent } from "../../cms/CmsContentContext";
import { apiUploadImage } from "../../cms/cmsApi";
import {
  CMS_COLLECTION_LIMITS,
  EQUIPMENT_DISPLAY_MODE_CAROUSEL,
  EQUIPMENT_DISPLAY_MODE_STATIC,
} from "../../cms/cmsContent";
import "./cms-panel.css";

const TABS = [
  { id: "services", label: "Услуги" },
  { id: "vacancies", label: "Вакансии" },
  { id: "projects", label: "Проекты" },
  { id: "partners", label: "Партнеры" },
  { id: "team", label: "Команда" },
  { id: "certificates", label: "Сертификаты" },
  { id: "contacts", label: "Контакты" },
];

function getServiceImageSlots(displayMode) {
  const isStatic = displayMode === EQUIPMENT_DISPLAY_MODE_STATIC;
  return Array.from({ length: isStatic ? 1 : 3 }, (_, i) => ({
    index: i,
    label: isStatic ? "Изображение" : `Изображение ${i + 1}`,
  }));
}

function ActionButton({ children, onClick, disabled = false, variant = "secondary", ariaLabel = "" }) {
  return (
    <button
      type="button"
      className={`cms-button cms-button--${variant}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel || undefined}
      title={ariaLabel || undefined}
    >
      {children}
    </button>
  );
}

function SaveStatus({ state, error }) {
  const labels = {
    idle: "Готово к редактированию",
    pending: "Есть несохраненные изменения",
    saving: "Сохранение на сервере...",
    saved: "Изменения сохранены",
    error: error || "Ошибка сохранения",
  };

  return (
    <div className={`cms-save-status cms-save-status--${state}`} role="status" aria-live="polite">
      <span className="cms-save-status__dot" aria-hidden="true" />
      {labels[state] || labels.idle}
    </div>
  );
}

function TextField({ label, value, onChange, placeholder = "" }) {
  return (
    <label className="cms-field">
      <span className="cms-field__label">{label}</span>
      <input
        className="cms-field__input"
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

function formatTeamMemberName(member) {
  return [member.lastName, member.firstName, member.middleName]
    .map((part) => (part || "").trim())
    .filter(Boolean)
    .join(" ");
}

function buildTeamMemberNamePatch(member, patch) {
  const nextMember = { ...member, ...patch };
  return {
    ...patch,
    name: formatTeamMemberName(nextMember),
  };
}

function NumberField({ label, value, onChange, min, max, step = "any" }) {
  return (
    <label className="cms-field">
      <span className="cms-field__label">{label}</span>
      <input
        className="cms-field__input"
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const next = Number(e.target.value);
          if (Number.isFinite(next)) onChange(next);
        }}
      />
    </label>
  );
}

function TextareaField({ label, value, onChange, rows = 3 }) {
  return (
    <label className="cms-field">
      <span className="cms-field__label">{label}</span>
      <textarea
        className="cms-field__textarea"
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

function ImageField({ label, src, onUpload, onDelete }) {
  const { trackAsyncOperation } = useCmsContent();
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const previewSrc = src;

  const openFileDialog = () => fileInputRef.current?.click();

  const uploadFile = async (file) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.type)) {
      setUploadError("Выберите изображение JPEG, PNG, WebP или GIF.");
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      setUploadError("Файл больше 20 МБ.");
      return;
    }

    setUploadError("");
    setUploading(true);
    try {
      await trackAsyncOperation(apiUploadImage(file).then((newSrc) => onUpload(newSrc)));
    } catch (err) {
      setUploadError(`Не удалось загрузить: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  const handleFile = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    void uploadFile(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    if (uploading) return;
    void uploadFile(event.dataTransfer.files?.[0]);
  };

  const handleDelete = () => {
    if (!window.confirm("Удалить изображение?")) return;
    onDelete();
  };

  return (
    <div
      className={`cms-image-field${dragging ? " is-dragging" : ""}`}
      aria-busy={uploading}
      onDragEnter={(event) => { event.preventDefault(); setDragging(true); }}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setDragging(false);
      }}
      onDrop={handleDrop}
    >
      <span className="cms-field__label">{label}</span>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="cms-upload-zone__input"
        onChange={handleFile}
        disabled={uploading}
      />
      {previewSrc ? (
        <div className="cms-image-field__preview-wrap">
          <div className="cms-image-field__preview-frame">
            <img loading="lazy" decoding="async" className="cms-image-field__preview" src={previewSrc} alt={label} />
          </div>
          <div className="cms-image-field__actions">
            <ActionButton onClick={openFileDialog} disabled={uploading}>
              {uploading ? "Загрузка..." : "Заменить"}
            </ActionButton>
            {src ? (
              <ActionButton variant="danger" onClick={handleDelete} disabled={uploading}>
                Удалить
              </ActionButton>
            ) : null}
          </div>
        </div>
      ) : (
        <button
          type="button"
          className={`cms-upload-zone${uploading ? " is-uploading" : ""}`}
          onClick={openFileDialog}
          disabled={uploading}
        >
          <span>{uploading ? "Загрузка..." : "Перетащите файл или нажмите для загрузки"}</span>
        </button>
      )}
      {uploadError ? <p className="cms-image-field__error" role="alert">{uploadError}</p> : null}
    </div>
  );
}

function ServiceImageField({ label, src, onUpload, onDelete }) {
  return (
    <ImageField label={label} src={src} onUpload={onUpload} onDelete={onDelete} />
  );
}

export default function CmsPanel({ onLogout }) {
  const [activeTab, setActiveTab] = useState("services");
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const {
    services, vacancies, projects, partners, teamMembers, certificates, contacts, vacanciesIntro,
    addCertificate, addPartner, addService, addTeamMember, addVacancy,
    moveCertificate, movePartner, moveService, moveTeamMember, moveVacancy,
    removeCertificate, removePartner, removeService, removeTeamMember, removeVacancy,
    resetContent, saveNow, updateCertificate, updateContacts, updatePartner, updateProject, updateService,
    updateTeamMember, updateVacanciesIntro, updateVacancy,
    loadState, pendingOperationCount, saveError, saveState,
  } = useCmsContent();

  const tabCounts = {
    services: services.length,
    vacancies: vacancies.length,
    projects: projects.length,
    partners: partners.length,
    team: teamMembers.length,
    certificates: certificates.length,
    contacts: 1,
  };

  const handleTabKeyDown = (event, tabIndex) => {
    let nextIndex = tabIndex;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIndex = (tabIndex + 1) % TABS.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") nextIndex = (tabIndex - 1 + TABS.length) % TABS.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = TABS.length - 1;
    else return;

    event.preventDefault();
    const nextTab = TABS[nextIndex];
    setActiveTab(nextTab.id);
    requestAnimationFrame(() => document.getElementById(`cms-tab-${nextTab.id}`)?.focus());
  };

  const updateServiceApproach = (service, i, patch) =>
    updateService(service.id, {
      approach: service.approach.map((item, idx) => idx === i ? { ...item, ...patch } : item),
    });

  const updateServiceResult = (service, i, patch) =>
    updateService(service.id, {
      results: service.results.map((item, idx) => idx === i ? { ...item, ...patch } : item),
    });

  const updateServiceEquipment = (service, imageIndex, src) =>
    updateService(service.id, {
      equipmentImages: service.equipmentImages.map((item, idx) => (
        idx === imageIndex ? { ...item, src } : item
      )),
    });

  const updateVacancyRequirement = (vacancy, i, value) =>
    updateVacancy(vacancy.id, {
      requirements: vacancy.requirements.map((item, idx) => idx === i ? value : item),
    });

  const handleReset = () => {
    if (window.confirm("Сбросить CMS к дефолтному содержимому?")) resetContent();
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      const result = await saveNow();
      if (result?.error) {
        const shouldContinue = window.confirm(
          "Не удалось сохранить последние изменения. Выйти без гарантии сохранения?",
        );
        if (!shouldContinue) return;
      }
      await onLogout();
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (loadState === "loading") {
    return <div className="cms-page"><div className="cms-loading">Загрузка...</div></div>;
  }

  if (loadState === "error") {
    return (
      <div className="cms-page">
        <div className="cms-loading cms-loading--error">
          <p>Не удалось загрузить данные с сервера.</p>
          <ActionButton variant="primary" onClick={() => window.location.reload()}>Повторить</ActionButton>
        </div>
      </div>
    );
  }

  if (loadState === "unauthorized") {
    return <div className="cms-page"><div className="cms-loading">Проверка авторизации...</div></div>;
  }

  return (
    <main className="cms-page">
      <section className="cms-shell">
        <header className="cms-shell__header">
          <div className="cms-shell__header-actions">
            <SaveStatus state={saveState} error={saveError} />
            <a className="cms-button cms-button--secondary" href="/" target="_blank" rel="noreferrer">Открыть сайт</a>
            <ActionButton variant="primary" onClick={() => void saveNow()} disabled={saveState === "saving"}>Сохранить</ActionButton>
            <ActionButton variant="ghost" onClick={handleReset} disabled={pendingOperationCount > 0}>Сбросить</ActionButton>
            <ActionButton variant="ghost" onClick={() => void handleLogout()} disabled={isLoggingOut}>
              {isLoggingOut ? "Выход..." : "Выйти"}
            </ActionButton>
          </div>
        </header>

        <div className="cms-workspace">
          <aside className="cms-sidebar">
            <div className="cms-tabs" role="tablist" aria-label="Разделы CMS" aria-orientation="vertical">
              {TABS.map((tab, tabIndex) => (
                <button
                  key={tab.id}
                  id={`cms-tab-${tab.id}`}
                  data-tab-id={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  aria-controls="cms-active-panel"
                  tabIndex={activeTab === tab.id ? 0 : -1}
                  className={`cms-tab${activeTab === tab.id ? " is-active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, tabIndex)}
                >
                  <span>{tab.label}</span>
                  <span className="cms-tab__count">{tabCounts[tab.id]}</span>
                </button>
              ))}
            </div>
          </aside>

          <div
            id="cms-active-panel"
            className="cms-content"
            role="tabpanel"
            aria-labelledby={`cms-tab-${activeTab}`}
          >

          {/* SERVICES */}
          {activeTab === "services" && (
            <section className="cms-section">
              <div className="cms-section__header">
                <h2 className="cms-section__title">Услуги</h2>
                <ActionButton variant="primary" onClick={addService} disabled={services.length >= CMS_COLLECTION_LIMITS.services}>Добавить</ActionButton>
              </div>

              {services.map((service, si) => {
                const slots = getServiceImageSlots(service.equipmentDisplayMode);
                return (
                  <article key={service.id} className="cms-card">
                    <div className="cms-card__header">
                      <h3 className="cms-card__title">{service.title || "Без названия"}</h3>
                      <div className="cms-card__actions">
                        <ActionButton ariaLabel="Переместить услугу вверх" onClick={() => moveService(service.id, -1)} disabled={si === 0}>↑</ActionButton>
                        <ActionButton ariaLabel="Переместить услугу вниз" onClick={() => moveService(service.id, 1)} disabled={si === services.length - 1}>↓</ActionButton>
                        <ActionButton variant="danger" disabled={services.length <= 3} onClick={() => { if (window.confirm("Удалить?")) removeService(service.id); }}>Удалить</ActionButton>
                      </div>
                    </div>

                    <TextareaField label="Заголовок" value={service.title} rows={2} onChange={(v) => updateService(service.id, { title: v })} />
                    <TextareaField label="Описание" value={service.description} rows={4} onChange={(v) => updateService(service.id, { description: v })} />
                    <TextareaField label="Цель" value={service.goal} rows={2} onChange={(v) => updateService(service.id, { goal: v })} />

                    <details className="cms-subsection">
                      <summary className="cms-subsection__title">Подход</summary>
                      {service.approach.map((item, i) => (
                        <div key={item.id} className="cms-mini-card">
                          <TextareaField label={`Блок ${i + 1}: заголовок`} value={item.title} rows={2} onChange={(v) => updateServiceApproach(service, i, { title: v })} />
                          <TextareaField label={`Блок ${i + 1}: описание`} value={item.description} onChange={(v) => updateServiceApproach(service, i, { description: v })} />
                        </div>
                      ))}
                    </details>

                    <details className="cms-subsection">
                      <summary className="cms-subsection__title">Результаты</summary>
                      {service.results.map((item, i) => (
                        <div key={item.id} className="cms-mini-card">
                          <TextareaField label={`Пункт ${i + 1}: заголовок`} value={item.title} rows={2} onChange={(v) => updateServiceResult(service, i, { title: v })} />
                          <TextareaField label={`Пункт ${i + 1}: описание`} value={item.description} onChange={(v) => updateServiceResult(service, i, { description: v })} />
                        </div>
                      ))}
                      <ImageField
                        label="Фото результата"
                        src={service.resultImageSrc}
                        onUpload={(src) => updateService(service.id, { resultImageSrc: src })}
                        onDelete={() => updateService(service.id, { resultImageSrc: "" })}
                      />
                    </details>

                    <details className="cms-subsection">
                      <summary className="cms-subsection__title">Инструменты и оборудование</summary>
                      <TextareaField label="Описание" value={service.toolsDescription} onChange={(v) => updateService(service.id, { toolsDescription: v })} />
                      <div className="cms-grid cms-grid--2">
                        <TextareaField label="Текст кнопки" value={service.toolsButtonLabel} rows={2} onChange={(v) => updateService(service.id, { toolsButtonLabel: v })} />
                        <TextField label="Ссылка кнопки" value={service.toolsLink} placeholder="#equipment или https://..." onChange={(v) => updateService(service.id, { toolsLink: v })} />
                      </div>
                    </details>

                    <details className="cms-subsection">
                      <summary className="cms-subsection__title">Фотографии услуги</summary>
                      <label className="cms-field">
                        <span className="cms-field__label">Количество изображений</span>
                        <select className="cms-field__select" value={service.equipmentDisplayMode} onChange={(e) => updateService(service.id, { equipmentDisplayMode: e.target.value })}>
                          <option value={EQUIPMENT_DISPLAY_MODE_CAROUSEL}>3 изображения</option>
                          <option value={EQUIPMENT_DISPLAY_MODE_STATIC}>1 изображение</option>
                        </select>
                      </label>
                      <div className={`cms-grid${slots.length > 1 ? " cms-grid--3" : ""}`}>
                        {slots.map(({ index, label }) => {
                          const image = service.equipmentImages[index];
                          if (!image) return null;
                          return (
                            <ServiceImageField
                              key={image.id}
                              label={label}
                              src={image.src}
                              onUpload={(src) => updateServiceEquipment(service, index, src)}
                              onDelete={() => updateServiceEquipment(service, index, "")}
                            />
                          );
                        })}
                      </div>
                    </details>
                  </article>
                );
              })}
            </section>
          )}

          {/* VACANCIES */}
          {activeTab === "vacancies" && (
            <section className="cms-section">
              <div className="cms-section__header">
                <h2 className="cms-section__title">Вакансии</h2>
                <ActionButton variant="primary" onClick={addVacancy} disabled={vacancies.length >= CMS_COLLECTION_LIMITS.vacancies}>Добавить</ActionButton>
              </div>
              <TextareaField label="Вводный текст раздела" value={vacanciesIntro} rows={4} onChange={updateVacanciesIntro} />
              {vacancies.map((vacancy, vi) => (
                <article key={vacancy.id} className="cms-card">
                  <div className="cms-card__header">
                    <h3 className="cms-card__title">{vacancy.title || "Без названия"}</h3>
                    <div className="cms-card__actions">
                      <ActionButton ariaLabel="Переместить вакансию вверх" onClick={() => moveVacancy(vacancy.id, -1)} disabled={vi === 0}>↑</ActionButton>
                      <ActionButton ariaLabel="Переместить вакансию вниз" onClick={() => moveVacancy(vacancy.id, 1)} disabled={vi === vacancies.length - 1}>↓</ActionButton>
                      <ActionButton variant="danger" onClick={() => { if (window.confirm("Удалить?")) removeVacancy(vacancy.id); }}>Удалить</ActionButton>
                    </div>
                  </div>
                  <TextareaField label="Должность" value={vacancy.title} rows={2} onChange={(v) => updateVacancy(vacancy.id, { title: v })} />
                  <div className="cms-grid cms-grid--3">
                    {vacancy.requirements.map((req, i) => (
                      <TextareaField key={`${vacancy.id}-req-${i}`} label={`Требование ${i + 1}`} value={req} rows={3} onChange={(v) => updateVacancyRequirement(vacancy, i, v)} />
                    ))}
                  </div>
                  <TextareaField label="Дополнительная информация" value={vacancy.details} rows={4} onChange={(v) => updateVacancy(vacancy.id, { details: v })} />
                  <div className="cms-grid cms-grid--2">
                    <TextareaField label="Текст CTA" value={vacancy.applyLabel} rows={2} onChange={(v) => updateVacancy(vacancy.id, { applyLabel: v })} />
                    <TextField label="Ссылка CTA" value={vacancy.applyLink} onChange={(v) => updateVacancy(vacancy.id, { applyLink: v })} />
                  </div>
                </article>
              ))}
            </section>
          )}

          {/* PROJECTS */}
          {activeTab === "projects" && (
            <section className="cms-section">
              <div className="cms-section__header">
                <h2 className="cms-section__title">Перспективные проекты</h2>
              </div>
              {projects.map((project, pi) => (
                <article key={project.id} className="cms-card">
                  <div className="cms-card__header">
                    <h3 className="cms-card__title">{project.title || "Без названия"}</h3>
                  </div>
                  <TextareaField label="Заголовок" value={project.title} rows={2} onChange={(v) => updateProject(pi, { title: v })} />
                  <TextareaField label="Краткое описание" value={project.summary} onChange={(v) => updateProject(pi, { summary: v })} />
                  <TextareaField label="История проекта" value={project.story} rows={4} onChange={(v) => updateProject(pi, { story: v })} />
                  <TextareaField label="Оборудование и статус" value={project.equipment} rows={4} onChange={(v) => updateProject(pi, { equipment: v })} />
                  <ImageField
                    label="Фотография проекта"
                    src={project.imageSrc}
                    onUpload={(src) => updateProject(pi, { imageSrc: src })}
                    onDelete={() => updateProject(pi, { imageSrc: "" })}
                  />
                </article>
              ))}
            </section>
          )}

          {/* PARTNERS */}
          {activeTab === "partners" && (
            <section className="cms-section">
              <div className="cms-section__header">
                <h2 className="cms-section__title">Партнеры</h2>
                <ActionButton variant="primary" onClick={addPartner} disabled={partners.length >= CMS_COLLECTION_LIMITS.partners}>Добавить</ActionButton>
              </div>
              {partners.map((partner, pi) => (
                <article key={partner.id} className="cms-card">
                  <div className="cms-card__header">
                    <h3 className="cms-card__title">{partner.name || "Без названия"}</h3>
                    <div className="cms-card__actions">
                      <ActionButton ariaLabel="Переместить партнера вверх" onClick={() => movePartner(partner.id, -1)} disabled={pi === 0}>↑</ActionButton>
                      <ActionButton ariaLabel="Переместить партнера вниз" onClick={() => movePartner(partner.id, 1)} disabled={pi === partners.length - 1}>↓</ActionButton>
                      <ActionButton variant="danger" onClick={() => { if (window.confirm("Удалить?")) removePartner(partner.id); }}>Удалить</ActionButton>
                    </div>
                  </div>
                  <TextField label="Название" value={partner.name} onChange={(v) => updatePartner(partner.id, { name: v })} />
                  <div className="cms-grid cms-grid--2">
                    <NumberField label="Ширина (px)" value={partner.width} min={1} max={5000} onChange={(v) => updatePartner(partner.id, { width: v })} />
                    <NumberField label="Высота (px)" value={partner.height} min={1} max={5000} onChange={(v) => updatePartner(partner.id, { height: v })} />
                  </div>
                  <ImageField
                    label="Логотип"
                    src={partner.imageSrc}
                    onUpload={(src) => updatePartner(partner.id, { imageSrc: src })}
                    onDelete={() => updatePartner(partner.id, { imageSrc: "" })}
                  />
                </article>
              ))}
            </section>
          )}

          {/* TEAM */}
          {activeTab === "team" && (
            <section className="cms-section">
              <div className="cms-section__header">
                <h2 className="cms-section__title">Команда</h2>
                <ActionButton variant="primary" onClick={addTeamMember} disabled={teamMembers.length >= CMS_COLLECTION_LIMITS.teamMembers}>Добавить</ActionButton>
              </div>
              {teamMembers.map((member, mi) => (
                <article key={member.id} className="cms-card">
                  <div className="cms-card__header">
                    <h3 className="cms-card__title">{member.name || "Без названия"}</h3>
                    <div className="cms-card__actions">
                      <ActionButton ariaLabel="Переместить сотрудника вверх" onClick={() => moveTeamMember(member.id, -1)} disabled={mi === 0}>↑</ActionButton>
                      <ActionButton ariaLabel="Переместить сотрудника вниз" onClick={() => moveTeamMember(member.id, 1)} disabled={mi === teamMembers.length - 1}>↓</ActionButton>
                      <ActionButton variant="danger" onClick={() => { if (window.confirm("Удалить?")) removeTeamMember(member.id); }}>Удалить</ActionButton>
                    </div>
                  </div>
                  <TextField
                    label="Фамилия"
                    value={member.lastName || ""}
                    onChange={(v) => updateTeamMember(member.id, buildTeamMemberNamePatch(member, { lastName: v }))}
                  />
                  <TextField
                    label="Имя"
                    value={member.firstName || ""}
                    onChange={(v) => updateTeamMember(member.id, buildTeamMemberNamePatch(member, { firstName: v }))}
                  />
                  <TextField
                    label="Отчество"
                    value={member.middleName || ""}
                    onChange={(v) => updateTeamMember(member.id, buildTeamMemberNamePatch(member, { middleName: v }))}
                  />
                  <TextField label="Должность" value={member.role} onChange={(v) => updateTeamMember(member.id, { role: v })} />
                  <ImageField
                    label="Фото"
                    src={member.photoSrc}
                    onUpload={(src) => updateTeamMember(member.id, { photoSrc: src, photoClass: "" })}
                    onDelete={() => updateTeamMember(member.id, { photoSrc: "", photoClass: "" })}
                  />
                </article>
              ))}
            </section>
          )}

          {/* CERTIFICATES */}
          {activeTab === "certificates" && (
            <section className="cms-section">
              <div className="cms-section__header">
                <h2 className="cms-section__title">Сертификаты</h2>
                <ActionButton variant="primary" onClick={addCertificate} disabled={certificates.length >= CMS_COLLECTION_LIMITS.certificates}>Добавить</ActionButton>
              </div>
              {certificates.map((cert, ci) => (
                <article key={cert.id} className="cms-card">
                  <div className="cms-card__header">
                    <h3 className="cms-card__title">{cert.title || "Без названия"}</h3>
                    <div className="cms-card__actions">
                      <ActionButton ariaLabel="Переместить сертификат вверх" onClick={() => moveCertificate(cert.id, -1)} disabled={ci === 0}>↑</ActionButton>
                      <ActionButton ariaLabel="Переместить сертификат вниз" onClick={() => moveCertificate(cert.id, 1)} disabled={ci === certificates.length - 1}>↓</ActionButton>
                      <ActionButton variant="danger" onClick={() => { if (window.confirm("Удалить?")) removeCertificate(cert.id); }}>Удалить</ActionButton>
                    </div>
                  </div>
                  <TextField label="Название" value={cert.title} onChange={(v) => updateCertificate(cert.id, { title: v })} />
                  <TextareaField label="Описание" value={cert.description || ""} onChange={(description) => updateCertificate(cert.id, { description })} />
                  <ImageField
                    label="Изображение сертификата"
                    src={cert.imageSrc}
                    onUpload={(src) => updateCertificate(cert.id, { imageSrc: src, downloadSrc: src, className: "figma-node" })}
                    onDelete={() => updateCertificate(cert.id, { imageSrc: "", downloadSrc: "", className: "figma-node" })}
                  />
                </article>
              ))}
            </section>
          )}

          {/* CONTACTS */}
          {activeTab === "contacts" && (
            <section className="cms-section">
              <div className="cms-section__header">
                <h2 className="cms-section__title">Контакты</h2>
              </div>
              <article className="cms-card cms-card--compact">
                <div className="cms-grid cms-grid--2">
                  <TextField label="Телефон" value={contacts.phone} onChange={(phone) => updateContacts({ phone })} />
                  <TextField label="Email" value={contacts.email} onChange={(email) => updateContacts({ email })} />
                  <TextField label="Telegram" value={contacts.telegram} onChange={(telegram) => updateContacts({ telegram })} />
                  <TextField label="Адрес" value={contacts.address} onChange={(address) => updateContacts({ address })} />
                  <NumberField label="Долгота" value={contacts.longitude} min={-180} max={180} onChange={(longitude) => updateContacts({ longitude })} />
                  <NumberField label="Широта" value={contacts.latitude} min={-90} max={90} onChange={(latitude) => updateContacts({ latitude })} />
                </div>
              </article>
            </section>
          )}

          </div>
        </div>
      </section>
    </main>
  );
}
