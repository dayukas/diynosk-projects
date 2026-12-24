import React, { useEffect, useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import {
  DiynoskProject,
  isGithubReleaseUrl,
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
  ProjectCategory,
  ProjectLinkType,
  ProjectStatus,
  ProjectVisualPreset,
  VISUAL_PRESET_OPTIONS,
} from '../data/projects';
import { SaveProjectPayload } from '../context/ProjectsContext';
import { useLanguage } from '../i18n/LanguageContext';
import { ProjectVisual } from './ProjectVisual';

interface AddEditProjectModalProps {
  isOpen: boolean;
  editingProject?: DiynoskProject | null;
  defaultUpcoming?: boolean;
  onClose: () => void;
  onSave: (payload: SaveProjectPayload) => Promise<void>;
}

export const AddEditProjectModal: React.FC<AddEditProjectModalProps> = ({
  isOpen,
  editingProject,
  defaultUpcoming = false,
  onClose,
  onSave,
}) => {
  const { t, translateCategory, translateStatus, translateVisualLabel } = useLanguage();
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('Web Platform');
  const [status, setStatus] = useState<ProjectStatus>(
    defaultUpcoming ? 'In Development' : 'Available'
  );
  const [featured, setFeatured] = useState(false);
  const [isUpcoming, setIsUpcoming] = useState(defaultUpcoming);
  const [shortDescription, setShortDescription] = useState('');
  const [overview, setOverview] = useState('');
  const [description, setDescription] = useState('');
  const [features, setFeatures] = useState<string[]>(['']);
  const [technologies, setTechnologies] = useState<string[]>([]);
  const [visualPreset, setVisualPreset] = useState<ProjectVisualPreset>('blueprint-nodes');
  const [imageSrc, setImageSrc] = useState('');
  const [projectUrl, setProjectUrl] = useState('');
  const [linkType, setLinkType] = useState<ProjectLinkType>('website');
  const [ctaLabel, setCtaLabel] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    if (editingProject) {
      setName(editingProject.name);
      setCategory(editingProject.category);
      setStatus(editingProject.status);
      setFeatured(editingProject.featured);
      setIsUpcoming(editingProject.isUpcoming);
      setShortDescription(editingProject.shortDescription);
      setOverview(editingProject.overview);
      setDescription(editingProject.description);
      setFeatures(editingProject.features.length ? [...editingProject.features] : ['']);
      setTechnologies([...editingProject.technologies]);
      setVisualPreset(editingProject.visualPreset);
      setImageSrc(editingProject.imageSrc || '');
      setProjectUrl(editingProject.isPlaceholderUrl ? '' : editingProject.projectUrl);
      setLinkType(editingProject.linkType);
      setCtaLabel(editingProject.ctaLabel);
    } else {
      setName('');
      setCategory('Web Platform');
      setStatus(defaultUpcoming ? 'In Development' : 'Available');
      setFeatured(false);
      setIsUpcoming(defaultUpcoming);
      setShortDescription('');
      setOverview('');
      setDescription('');
      setFeatures(['']);
      setTechnologies([]);
      setVisualPreset('blueprint-nodes');
      setImageSrc('');
      setProjectUrl('');
      setLinkType('website');
      setCtaLabel('');
    }
  }, [isOpen, editingProject, defaultUpcoming]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError(t.formModal.errName);
      return;
    }
    if (shortDescription.trim().length < 10) {
      setError(t.formModal.errShortDesc);
      return;
    }
    if (projectUrl.trim() && !/^https:\/\/.+/.test(projectUrl.trim())) {
      setError(t.formModal.errUrl);
      return;
    }
    setError('');
    setSaving(true);
    try {
      await onSave({
        slug: editingProject?.slug,
        name,
        category,
        status,
        featured,
        isUpcoming,
        shortDescription,
        overview: overview || shortDescription,
        description: description || shortDescription,
        features,
        technologies,
        visualPreset,
        imageSrc,
        projectUrl,
        linkType: isGithubReleaseUrl(projectUrl) ? 'github-release' : linkType,
        ctaLabel,
        isPlaceholderUrl: !projectUrl.trim(),
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t.formModal.errGeneric);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-edit-project-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-surface border border-hairline rounded-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-surface border-b border-hairline">
          <h2 id="add-edit-project-title" className="text-lg font-semibold text-ink">
            {editingProject
              ? t.formModal.titleEdit
              : defaultUpcoming
              ? t.formModal.titleAddUpcoming
              : t.formModal.titleAdd}
          </h2>
          <button
            type="button"
            aria-label={t.formModal.closeAria}
            onClick={onClose}
            className="p-2 text-muted hover:text-ink hover:bg-surface-elevated rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && (
            <div className="px-4 py-3 text-sm text-red-700 dark:text-red-200 bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-800/60 rounded-lg">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="p-name" className="block text-xs font-medium text-ink mb-1.5">
                {t.formModal.nameLabel}
              </label>
              <input
                id="p-name"
                required
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.formModal.namePlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-obsidian border border-hairline rounded-lg text-ink focus:outline-none focus:border-[#E7381C]"
              />
            </div>

            <div>
              <label htmlFor="p-cat" className="block text-xs font-medium text-ink mb-1.5">
                {t.formModal.categoryLabel}
              </label>
              <select
                id="p-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                className="w-full px-3.5 py-2.5 text-sm bg-obsidian border border-hairline rounded-lg text-ink focus:outline-none focus:border-[#E7381C]"
              >
                {PROJECT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {translateCategory(c)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="p-status" className="block text-xs font-medium text-ink mb-1.5">
                {t.formModal.statusLabel}
              </label>
              <select
                id="p-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                className="w-full px-3.5 py-2.5 text-sm bg-obsidian border border-hairline rounded-lg text-ink focus:outline-none focus:border-[#E7381C]"
              >
                {PROJECT_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {translateStatus(s)}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 flex flex-wrap gap-5 pt-1">
              <label className="inline-flex items-center gap-2 text-xs text-muted cursor-pointer">
                <input
                  type="checkbox"
                  checked={isUpcoming}
                  onChange={(e) => setIsUpcoming(e.target.checked)}
                  className="accent-[#E7381C]"
                />
                <span>{t.formModal.upcomingCheckbox}</span>
              </label>
              <label className="inline-flex items-center gap-2 text-xs text-muted cursor-pointer">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="accent-[#E7381C]"
                />
                <span>{t.formModal.featuredCheckbox}</span>
              </label>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="p-short" className="block text-xs font-medium text-ink mb-1.5">
                {t.formModal.shortDescLabel}
              </label>
              <textarea
                id="p-short"
                required
                rows={2}
                maxLength={320}
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder={t.formModal.shortDescPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-obsidian border border-hairline rounded-lg text-ink focus:outline-none focus:border-[#E7381C]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="p-overview" className="block text-xs font-medium text-ink mb-1.5">
                {t.formModal.overviewLabel}
              </label>
              <textarea
                id="p-overview"
                rows={2}
                maxLength={800}
                value={overview}
                onChange={(e) => setOverview(e.target.value)}
                placeholder={t.formModal.overviewPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-obsidian border border-hairline rounded-lg text-ink focus:outline-none focus:border-[#E7381C]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="p-desc" className="block text-xs font-medium text-ink mb-1.5">
                {t.formModal.fullDescLabel}
              </label>
              <textarea
                id="p-desc"
                rows={3}
                maxLength={3500}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t.formModal.fullDescPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-obsidian border border-hairline rounded-lg text-ink focus:outline-none focus:border-[#E7381C]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="p-url" className="block text-xs font-medium text-ink mb-1.5">
                {t.formModal.urlLabel}
              </label>
              <input
                id="p-url"
                dir="ltr"
                maxLength={500}
                value={projectUrl}
                onChange={(e) => {
                  const nextUrl = e.target.value;
                  setProjectUrl(nextUrl);
                  if (isGithubReleaseUrl(nextUrl)) {
                    setLinkType('github-release');
                  }
                }}
                placeholder="https://your-project-domain.com"
                className="w-full px-3.5 py-2.5 text-sm font-mono bg-obsidian border border-hairline rounded-lg text-ink focus:outline-none focus:border-[#E7381C] text-left"
              />
            </div>

            <div>
              <label htmlFor="p-link-type" className="block text-xs font-medium text-ink mb-1.5">
                {t.formModal.linkTypeLabel}
              </label>
              <select
                id="p-link-type"
                value={linkType}
                onChange={(e) => setLinkType(e.target.value as ProjectLinkType)}
                className="w-full px-3.5 py-2.5 text-sm bg-obsidian border border-hairline rounded-lg text-ink focus:outline-none focus:border-[#E7381C]"
              >
                <option value="website">{t.linkTypes.website}</option>
                <option value="github-release">{t.linkTypes['github-release']}</option>
              </select>
            </div>

            <div>
              <label htmlFor="p-cta" className="block text-xs font-medium text-ink mb-1.5">
                {t.formModal.ctaLabel}
              </label>
              <input
                id="p-cta"
                maxLength={60}
                value={ctaLabel}
                onChange={(e) => setCtaLabel(e.target.value)}
                placeholder={t.formModal.ctaPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-obsidian border border-hairline rounded-lg text-ink focus:outline-none focus:border-[#E7381C]"
              />
            </div>
          </div>

          <div className="space-y-2.5 pt-3 border-t border-hairline">
            <span className="block text-xs font-medium text-ink">
              {t.formModal.visualPresetLabel}
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {VISUAL_PRESET_OPTIONS.map((opt) => {
                const selected = visualPreset === opt.id && !imageSrc;
                const label = translateVisualLabel(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setVisualPreset(opt.id);
                      setImageSrc(opt.src || '');
                    }}
                    className={`overflow-hidden rounded-lg border text-start transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#E7381C] ring-1 ring-[#E7381C]'
                        : 'border-hairline hover:border-hairline-strong'
                    }`}
                  >
                    <ProjectVisual
                      preset={opt.id}
                      imageSrc={opt.src}
                      alt={label}
                      hoverScale={false}
                    />
                    <div className="px-2 py-1 text-[11px] text-muted truncate bg-obsidian">
                      {label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-hairline">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-ink">{t.formModal.featuresLabel}</span>
              {features.length < 15 && (
                <button
                  type="button"
                  onClick={() => setFeatures((prev) => [...prev, ''])}
                  className="inline-flex items-center gap-1 text-xs text-violet-soft hover:text-ink cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.formModal.addFeature}</span>
                </button>
              )}
            </div>
            {features.map((feat, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  value={feat}
                  onChange={(e) => {
                    const next = [...features];
                    next[idx] = e.target.value;
                    setFeatures(next);
                  }}
                  placeholder={`${t.formModal.featurePlaceholder} ${idx + 1}`}
                  className="flex-1 px-3 py-2 text-sm bg-obsidian border border-hairline rounded-lg text-ink focus:outline-none focus:border-[#E7381C]"
                />
                {features.length > 1 && (
                  <button
                    type="button"
                    aria-label={t.formModal.removeFeatureAria}
                    onClick={() => setFeatures((prev) => prev.filter((_, i) => i !== idx))}
                    className="p-2 text-muted hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-3 border-t border-hairline">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-ink">{t.formModal.techLabel}</span>
              {technologies.length < 15 && (
                <button
                  type="button"
                  onClick={() => setTechnologies((prev) => [...prev, ''])}
                  className="inline-flex items-center gap-1 text-xs text-violet-soft hover:text-ink cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.formModal.addTech}</span>
                </button>
              )}
            </div>
            {technologies.length === 0 && (
              <p className="text-xs text-subtle">{t.details.noTechListed}</p>
            )}
            {technologies.map((tech, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  value={tech}
                  onChange={(e) => {
                    const next = [...technologies];
                    next[idx] = e.target.value;
                    setTechnologies(next);
                  }}
                  placeholder={`${t.formModal.techPlaceholder} ${idx + 1}`}
                  className="flex-1 px-3 py-2 text-sm bg-obsidian border border-hairline rounded-lg text-ink focus:outline-none focus:border-[#E7381C]"
                />
                <button
                  type="button"
                  aria-label={t.formModal.removeTechAria}
                  onClick={() => setTechnologies((prev) => prev.filter((_, i) => i !== idx))}
                  className="p-2 text-muted hover:text-red-400 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-hairline flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-muted hover:text-ink cursor-pointer"
            >
              {t.formModal.cancel}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 text-sm font-medium text-white bg-[#E7381C] hover:bg-[#C82C13] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
            >
              {saving
                ? t.formModal.saving
                : editingProject
                ? t.formModal.saveChanges
                : t.formModal.saveProject}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
