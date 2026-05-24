import { useRef, useState } from "react";
import { useCmsContent } from "../../cms/CmsContentContext";
import { apiUploadImage, apiDeleteImage } from "../../cms/cmsApi";
import {
  DEFAULT_SERVICE_RESULT_IMAGE_SETS,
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
];

function getServiceImageSlots(displayMode) {
  const isStatic = displayMode === EQUIPMENT_DISPLAY_MODE_STATIC;
  return Array.from({ length: isStatic ? 1 : 3 }, (_, i) => ({
    index: i,
    label: isStatic ? "Изображение" : `Фото ${i + 1}`,
  }));
}

function getResultImagePreviewSet(index) {
  return DEFAULT_SERVICE_RESULT_IMAGE_SETS[index % DEFAULT_SERVICE_RESULT_IMAGE_SETS.length];
}

function buildResultImagePatch(service, key, src) {
  const resultImage = {
    ...(service.resultImage || {}),
    [key]: src,
  };

  return {
    resultImage,
    resultImageSrc: resultImage.desktopSrc || "",
  };
}

function ActionButton({ children, onClick, disabled = false, variant = "secondary" }) {
  return (
    <button
      type="button"
      className={`cms-button cms-button--${variant}`}
      onClick={onClick}
      disabled={disabled}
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
    <div className={`cms-save-status cms-save-status--${state}`}>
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

function NumberField({ label, value, onChange }) {
  return (
    <label className="cms-field">
      <span className="cms-field__label">{label}</span>
      <input
        className="cms-field__input"
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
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

function ImageField({ label, src, fallbackSrc = "", fallbackNote = "", onUpload, onDelete }) {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const previewSrc = src || fallbackSrc;

  const openFileDialog = () => fileInputRef.current?.click();

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    setUploading(true);
    try {
      const newSrc = await apiUploadImage(file);
      if (src && src.startsWith("/cms-uploads/") && src !== newSrc) {
        await apiDeleteImage(src).catch(() => {});
      }
      onUpload(newSrc);
    } catch (err) {
      window.alert("Не удалось загрузить: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Удалить изображение?")) return;
    if (src && src.startsWith("/cms-uploads/")) {
      await apiDeleteImage(src).catch(() => {});
    }
    onDelete();
  };

  return (
    <div className="cms-image-field">
      <span className="cms-field__label">{label}</span>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="cms-upload-zone__input"
        onChange={handleFile}
        disabled={uploading}
      />
      {previewSrc ? (
        <div className="cms-image-field__preview-wrap">
          <div className="cms-image-field__preview-frame">
            <img className="cms-image-field__preview" src={previewSrc} alt={label} />
          </div>
          {!src && fallbackNote ? (
            <div className="cms-image-field__note">{fallbackNote}</div>
          ) : null}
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
          <span>{uploading ? "Загрузка..." : "Загрузить изображение"}</span>
        </button>
      )}
    </div>
  );
}

function ServiceImageField({ label, src, onUpload, onDelete }) {
  return (
    <div className="cms-image-pair">
      <span className="cms-field__label">{label}</span>
      <ImageField
        label="Фото"
        src={src}
        onUpload={onUpload}
        onDelete={onDelete}
      />
    </div>
  );
}

export default function CmsPanel({ onLogout }) {
  const [activeTab, setActiveTab] = useState("services");
  const {
    services, vacancies, projects, partners, teamMembers, certificates, vacanciesIntro,
    addCertificate, addPartner, addService, addTeamMember, addVacancy,
    moveCertificate, movePartner, moveService, moveTeamMember, moveVacancy,
    removeCertificate, removePartner, removeService, removeTeamMember, removeVacancy,
    resetContent, updateCertificate, updatePartner, updateProject, updateService,
    updateTeamMember, updateVacanciesIntro, updateVacancy,
    loadState, saveError, saveState,
  } = useCmsContent();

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
        idx === imageIndex ? { ...item, src, desktopSrc: src, mobileSrc: src } : item
      )),
    });

  const updateVacancyRequirement = (vacancy, i, value) =>
    updateVacancy(vacancy.id, {
      requirements: vacancy.requirements.map((item, idx) => idx === i ? value : item),
    });

  const handleReset = () => {
    if (window.confirm("Сбросить CMS к дефолтному содержимому?")) resetContent();
  };

  if (loadState === "loading") {
    return <div className="cms-page"><div className="cms-loading">Загрузка...</div></div>;
  }

  if (loadState === "error") {
    return <div className="cms-page"><div className="cms-loading cms-loading--error">Не удалось загрузить данные с сервера.</div></div>;
  }

  if (loadState === "unauthorized") {
    return <div className="cms-page"><div className="cms-loading">Проверка авторизации...</div></div>;
  }

  return (
    <main className="cms-page">
      <section className="cms-shell">
        <header className="cms-shell__header">
          <div>
            <p className="cms-shell__eyebrow">Aterra CMS</p>
            <h1 className="cms-shell__title">Управление контентом</h1>
          </div>
          <div className="cms-shell__header-actions">
            <SaveStatus state={saveState} error={saveError} />
            <ActionButton variant="ghost" onClick={handleReset}>Сбросить</ActionButton>
            <ActionButton variant="ghost" onClick={onLogout}>Выйти</ActionButton>
          </div>
        </header>

        <div className="cms-shell__note">
          <p>Изменения сохраняются автоматически на сервере.</p>
          <p>Для изображений используйте кнопки загрузки, замены и удаления. Путь к файлам в CMS не показывается.</p>
        </div>

        <div className="cms-tabs" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`cms-tab${activeTab === tab.id ? " is-active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="cms-content">

          {/* SERVICES */}
          {activeTab === "services" && (
            <section className="cms-section">
              <div className="cms-section__header">
                <div>
                  <h2 className="cms-section__title">Услуги</h2>
                  <p className="cms-section__text">Первые три используют оригинальные макеты, остальные — шаблон первой карточки.</p>
                </div>
                <ActionButton variant="primary" onClick={addService}>Добавить</ActionButton>
              </div>

              {services.map((service, si) => {
                const slots = getServiceImageSlots(service.equipmentDisplayMode);
                const resultImagePreviewSet = getResultImagePreviewSet(si);
                return (
                  <article key={service.id} className="cms-card">
                    <div className="cms-card__header">
                      <div>
                        <p className="cms-card__eyebrow">Услуга {si + 1}</p>
                        <h3 className="cms-card__title">{service.title || "Без названия"}</h3>
                      </div>
                      <div className="cms-card__actions">
                        <ActionButton onClick={() => moveService(service.id, -1)} disabled={si === 0}>↑</ActionButton>
                        <ActionButton onClick={() => moveService(service.id, 1)} disabled={si === services.length - 1}>↓</ActionButton>
                        <ActionButton variant="danger" onClick={() => { if (window.confirm("Удалить?")) removeService(service.id); }}>Удалить</ActionButton>
                      </div>
                    </div>

                    <TextareaField label="Заголовок" value={service.title} rows={2} onChange={(v) => updateService(service.id, { title: v })} />
                    <TextareaField label="Описание" value={service.description} rows={4} onChange={(v) => updateService(service.id, { description: v })} />
                    <TextareaField label="Цель" value={service.goal} rows={2} onChange={(v) => updateService(service.id, { goal: v })} />

                    <div className="cms-subsection">
                      <h4 className="cms-subsection__title">Подход</h4>
                      {service.approach.map((item, i) => (
                        <div key={item.id} className="cms-mini-card">
                          <TextareaField label={`Блок ${i + 1}: заголовок`} value={item.title} rows={2} onChange={(v) => updateServiceApproach(service, i, { title: v })} />
                          <TextareaField label={`Блок ${i + 1}: описание`} value={item.description} onChange={(v) => updateServiceApproach(service, i, { description: v })} />
                        </div>
                      ))}
                    </div>

                    <div className="cms-subsection">
                      <h4 className="cms-subsection__title">Результаты</h4>
                      {service.results.map((item, i) => (
                        <div key={item.id} className="cms-mini-card">
                          <TextareaField label={`Пункт ${i + 1}: заголовок`} value={item.title} rows={2} onChange={(v) => updateServiceResult(service, i, { title: v })} />
                          <TextareaField label={`Пункт ${i + 1}: описание`} value={item.description} onChange={(v) => updateServiceResult(service, i, { description: v })} />
                        </div>
                      ))}
                      <div className="cms-grid cms-grid--2">
                        <ImageField
                          label="Фото результата: десктоп"
                          src={service.resultImage?.desktopSrc || service.resultImageSrc}
                          fallbackSrc={resultImagePreviewSet.desktopSrc}
                          fallbackNote="Сейчас используется десктопное изображение по умолчанию"
                          onUpload={(src) => updateService(service.id, buildResultImagePatch(service, "desktopSrc", src))}
                          onDelete={() => updateService(service.id, buildResultImagePatch(service, "desktopSrc", ""))}
                        />
                        <ImageField
                          label="Фото результата: мобильная версия"
                          src={service.resultImage?.mobileSrc}
                          fallbackSrc={resultImagePreviewSet.mobileSrc}
                          fallbackNote="Сейчас используется мобильное изображение по умолчанию"
                          onUpload={(src) => updateService(service.id, buildResultImagePatch(service, "mobileSrc", src))}
                          onDelete={() => updateService(service.id, buildResultImagePatch(service, "mobileSrc", ""))}
                        />
                      </div>
                    </div>

                    <div className="cms-subsection">
                      <h4 className="cms-subsection__title">Инструменты и оборудование</h4>
                      <TextareaField label="Описание" value={service.toolsDescription} onChange={(v) => updateService(service.id, { toolsDescription: v })} />
                      <div className="cms-grid cms-grid--2">
                        <TextareaField label="Текст кнопки" value={service.toolsButtonLabel} rows={2} onChange={(v) => updateService(service.id, { toolsButtonLabel: v })} />
                        <TextField label="Ссылка кнопки" value={service.toolsLink} placeholder="https://..." onChange={(v) => updateService(service.id, { toolsLink: v })} />
                      </div>
                    </div>

                    <div className="cms-subsection">
                      <h4 className="cms-subsection__title">Фотографии услуги</h4>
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
                              src={image.src || image.desktopSrc || image.mobileSrc}
                              onUpload={(src) => updateServiceEquipment(service, index, src)}
                              onDelete={() => updateServiceEquipment(service, index, "")}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>
          )}

          {/* VACANCIES */}
          {activeTab === "vacancies" && (
            <section className="cms-section">
              <div className="cms-section__header">
                <div>
                  <h2 className="cms-section__title">Вакансии</h2>
                  <p className="cms-section__text">Используются на странице #and.</p>
                </div>
                <ActionButton variant="primary" onClick={addVacancy}>Добавить</ActionButton>
              </div>
              <TextareaField label="Вводный текст раздела" value={vacanciesIntro} rows={4} onChange={updateVacanciesIntro} />
              {vacancies.map((vacancy, vi) => (
                <article key={vacancy.id} className="cms-card">
                  <div className="cms-card__header">
                    <div>
                      <p className="cms-card__eyebrow">Вакансия {vi + 1}</p>
                      <h3 className="cms-card__title">{vacancy.title || "Без названия"}</h3>
                    </div>
                    <div className="cms-card__actions">
                      <ActionButton onClick={() => moveVacancy(vacancy.id, -1)} disabled={vi === 0}>↑</ActionButton>
                      <ActionButton onClick={() => moveVacancy(vacancy.id, 1)} disabled={vi === vacancies.length - 1}>↓</ActionButton>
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
                <div>
                  <h2 className="cms-section__title">Перспективные проекты</h2>
                  <p className="cms-section__text">Всегда три проекта на странице #and.</p>
                </div>
              </div>
              {projects.map((project, pi) => (
                <article key={project.id} className="cms-card">
                  <div className="cms-card__header">
                    <div>
                      <p className="cms-card__eyebrow">Проект {pi + 1}</p>
                      <h3 className="cms-card__title">{project.title || "Без названия"}</h3>
                    </div>
                  </div>
                  <TextareaField label="Заголовок" value={project.title} rows={2} onChange={(v) => updateProject(pi, { title: v })} />
                  <TextareaField label="Краткое описание" value={project.summary} onChange={(v) => updateProject(pi, { summary: v })} />
                  <TextareaField label="История проекта" value={project.story} rows={4} onChange={(v) => updateProject(pi, { story: v })} />
                  <TextareaField label="Оборудование и статус" value={project.equipment} rows={4} onChange={(v) => updateProject(pi, { equipment: v })} />
                </article>
              ))}
            </section>
          )}

          {/* PARTNERS */}
          {activeTab === "partners" && (
            <section className="cms-section">
              <div className="cms-section__header">
                <div>
                  <h2 className="cms-section__title">Партнеры</h2>
                  <p className="cms-section__text">Логотипы в бегущей строке на #and и #about.</p>
                </div>
                <ActionButton variant="primary" onClick={addPartner}>Добавить</ActionButton>
              </div>
              {partners.map((partner, pi) => (
                <article key={partner.id} className="cms-card">
                  <div className="cms-card__header">
                    <div>
                      <p className="cms-card__eyebrow">Партнер {pi + 1}</p>
                      <h3 className="cms-card__title">{partner.name || "Без названия"}</h3>
                    </div>
                    <div className="cms-card__actions">
                      <ActionButton onClick={() => movePartner(partner.id, -1)} disabled={pi === 0}>↑</ActionButton>
                      <ActionButton onClick={() => movePartner(partner.id, 1)} disabled={pi === partners.length - 1}>↓</ActionButton>
                      <ActionButton variant="danger" onClick={() => { if (window.confirm("Удалить?")) removePartner(partner.id); }}>Удалить</ActionButton>
                    </div>
                  </div>
                  <TextField label="Название" value={partner.name} onChange={(v) => updatePartner(partner.id, { name: v })} />
                  <div className="cms-grid cms-grid--2">
                    <NumberField label="Ширина (px)" value={partner.width} onChange={(v) => updatePartner(partner.id, { width: v })} />
                    <NumberField label="Высота (px)" value={partner.height} onChange={(v) => updatePartner(partner.id, { height: v })} />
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
                <div>
                  <h2 className="cms-section__title">Команда</h2>
                  <p className="cms-section__text">Карусель на странице #about.</p>
                </div>
                <ActionButton variant="primary" onClick={addTeamMember}>Добавить</ActionButton>
              </div>
              {teamMembers.map((member, mi) => (
                <article key={member.id} className="cms-card">
                  <div className="cms-card__header">
                    <div>
                      <p className="cms-card__eyebrow">Сотрудник {mi + 1}</p>
                      <h3 className="cms-card__title">{member.name || "Без названия"}</h3>
                    </div>
                    <div className="cms-card__actions">
                      <ActionButton onClick={() => moveTeamMember(member.id, -1)} disabled={mi === 0}>↑</ActionButton>
                      <ActionButton onClick={() => moveTeamMember(member.id, 1)} disabled={mi === teamMembers.length - 1}>↓</ActionButton>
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
                    onUpload={(src) => updateTeamMember(member.id, { photoSrc: src })}
                    onDelete={() => updateTeamMember(member.id, { photoSrc: "" })}
                  />
                </article>
              ))}
            </section>
          )}

          {/* CERTIFICATES */}
          {activeTab === "certificates" && (
            <section className="cms-section">
              <div className="cms-section__header">
                <div>
                  <h2 className="cms-section__title">Сертификаты</h2>
                  <p className="cms-section__text">Карусель на странице #about.</p>
                </div>
                <ActionButton variant="primary" onClick={addCertificate}>Добавить</ActionButton>
              </div>
              {certificates.map((cert, ci) => (
                <article key={cert.id} className="cms-card">
                  <div className="cms-card__header">
                    <div>
                      <p className="cms-card__eyebrow">Сертификат {ci + 1}</p>
                      <h3 className="cms-card__title">{cert.title || "Без названия"}</h3>
                    </div>
                    <div className="cms-card__actions">
                      <ActionButton onClick={() => moveCertificate(cert.id, -1)} disabled={ci === 0}>↑</ActionButton>
                      <ActionButton onClick={() => moveCertificate(cert.id, 1)} disabled={ci === certificates.length - 1}>↓</ActionButton>
                      <ActionButton variant="danger" onClick={() => { if (window.confirm("Удалить?")) removeCertificate(cert.id); }}>Удалить</ActionButton>
                    </div>
                  </div>
                  <TextField label="Название" value={cert.title} onChange={(v) => updateCertificate(cert.id, { title: v })} />
                  <ImageField
                    label="Изображение сертификата"
                    src={cert.imageSrc}
                    onUpload={(src) => updateCertificate(cert.id, { imageSrc: src })}
                    onDelete={() => updateCertificate(cert.id, { imageSrc: "" })}
                  />
                </article>
              ))}
            </section>
          )}

        </div>
      </section>
    </main>
  );
}
