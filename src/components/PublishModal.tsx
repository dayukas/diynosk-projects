import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { LogIn, LogOut, X } from 'lucide-react';
import type { DsProject, ProjectCategory, ProjectFormInput } from '../types/project';
import {
  PROJECT_CATEGORIES,
  validateProjectInput,
  type ProjectValidationErrors,
} from '../utils/projectLogic';

interface PublishModalProps {
  isOpen: boolean;
  editingProject: DsProject | null;
  currentUser: User | null;
  onClose: () => void;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onSubmitProject: (input: ProjectFormInput, existingId?: string) => Promise<void>;
}

const emptyForm = (user: User | null): ProjectFormInput => ({
  title: '',
  summary: '',
  category: 'Tabular ML',
  authorName: user?.displayName || '',
  authorHandle: user?.email ? `@${user.email.split('@')[0].slice(0, 20)}` : '@diynosk',
  datasetName: '',
  datasetSize: '',
  framework: 'PyTorch',
  metricLabel: 'F1 Score',
  metricValue: '',
  latencyMs: '15',
  architecture: '',
  methodology: '',
  codeSnippet: '',
  repoUrl: '',
  notebookUrl: '',
});

export function PublishModal({
  isOpen,
  editingProject,
  currentUser,
  onClose,
  onSignIn,
  onSignOut,
  onSubmitProject,
}: PublishModalProps) {
  const [form, setForm] = useState<ProjectFormInput>(() => emptyForm(currentUser));
  const [errors, setErrors] = useState<ProjectValidationErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setErrors({});
    setSubmitError('');
    if (editingProject) {
      setForm({
        title: editingProject.title,
        summary: editingProject.summary,
        category: editingProject.category,
        authorName: editingProject.authorName,
        authorHandle: editingProject.authorHandle,
        datasetName: editingProject.datasetName,
        datasetSize: editingProject.datasetSize,
        framework: editingProject.framework,
        metricLabel: editingProject.metricLabel,
        metricValue: editingProject.metricValue,
        latencyMs: String(editingProject.latencyMs),
        architecture: editingProject.architecture,
        methodology: editingProject.methodology,
        codeSnippet: editingProject.codeSnippet,
        repoUrl: editingProject.repoUrl || '',
        notebookUrl: editingProject.notebookUrl || '',
      });
    } else {
      setForm(emptyForm(currentUser));
    }
  }, [isOpen, editingProject, currentUser]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateField = <K extends keyof ProjectFormInput>(
    field: K,
    value: ProjectFormInput[K],
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateProjectInput(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    if (!currentUser) {
      setSubmitError('Please sign in with Google first to publish to Diynosk Cloud.');
      return;
    }
    setSubmitting(true);
    setSubmitError('');
    try {
      await onSubmitProject(form, editingProject?.id);
      onClose();
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to save project to Diynosk Cloud.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="publish-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <h2 id="publish-modal-title" className="font-display text-lg font-bold text-slate-900">
            {editingProject ? 'Edit DS Project' : 'Publish DS Project'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close publish dialog"
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Auth Banner */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {currentUser
                  ? `Signed in as ${currentUser.displayName || currentUser.email}`
                  : 'Team Diynosk Cloud Publishing'}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {currentUser
                  ? 'Projects you publish sync across devices via Firebase Firestore.'
                  : 'Sign in with Google so you and your brother can publish and manage shared experiments.'}
              </p>
            </div>
            {currentUser ? (
              <button
                type="button"
                onClick={() => void onSignOut()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                Sign Out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void onSignIn()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                Sign in with Google
              </button>
            )}
          </div>

          {submitError && (
            <div role="alert" className="p-3 text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg">
              {submitError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="proj-title" className="block text-xs font-medium text-slate-700 mb-1">
                  Project Title
                </label>
                <input
                  id="proj-title"
                  type="text"
                  value={form.title}
                  onChange={(e) => updateField('title', e.target.value)}
                  placeholder="e.g., Sparse Attention Demand Forecaster"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                />
                {errors.title && <p className="text-xs text-rose-600 mt-1">{errors.title}</p>}
              </div>

              <div>
                <label htmlFor="proj-category" className="block text-xs font-medium text-slate-700 mb-1">
                  Domain
                </label>
                <select
                  id="proj-category"
                  value={form.category}
                  onChange={(e) => updateField('category', e.target.value as ProjectCategory)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {PROJECT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                {errors.category && <p className="text-xs text-rose-600 mt-1">{errors.category}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="proj-summary" className="block text-xs font-medium text-slate-700 mb-1">
                Abstract Summary
              </label>
              <textarea
                id="proj-summary"
                rows={2}
                value={form.summary}
                onChange={(e) => updateField('summary', e.target.value)}
                placeholder="One-sentence summary of the modeling goal and headline gain."
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              />
              {errors.summary && <p className="text-xs text-rose-600 mt-1">{errors.summary}</p>}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="proj-author" className="block text-xs font-medium text-slate-700 mb-1">
                  Lead Researcher
                </label>
                <input
                  id="proj-author"
                  type="text"
                  value={form.authorName}
                  onChange={(e) => updateField('authorName', e.target.value)}
                  placeholder="Arjun Nair"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                {errors.authorName && <p className="text-xs text-rose-600 mt-1">{errors.authorName}</p>}
              </div>

              <div>
                <label htmlFor="proj-handle" className="block text-xs font-medium text-slate-700 mb-1">
                  Researcher Handle
                </label>
                <input
                  id="proj-handle"
                  type="text"
                  value={form.authorHandle}
                  onChange={(e) => updateField('authorHandle', e.target.value)}
                  placeholder="@arjun-diynosk"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                {errors.authorHandle && <p className="text-xs text-rose-600 mt-1">{errors.authorHandle}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="proj-dataset" className="block text-xs font-medium text-slate-700 mb-1">
                  Dataset Name
                </label>
                <input
                  id="proj-dataset"
                  type="text"
                  value={form.datasetName}
                  onChange={(e) => updateField('datasetName', e.target.value)}
                  placeholder="e.g., OpenML-CC18"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                {errors.datasetName && <p className="text-xs text-rose-600 mt-1">{errors.datasetName}</p>}
              </div>

              <div>
                <label htmlFor="proj-size" className="block text-xs font-medium text-slate-700 mb-1">
                  Dataset Volume
                </label>
                <input
                  id="proj-size"
                  type="text"
                  value={form.datasetSize}
                  onChange={(e) => updateField('datasetSize', e.target.value)}
                  placeholder="e.g., 1.2M rows"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                {errors.datasetSize && <p className="text-xs text-rose-600 mt-1">{errors.datasetSize}</p>}
              </div>

              <div>
                <label htmlFor="proj-framework" className="block text-xs font-medium text-slate-700 mb-1">
                  Framework
                </label>
                <input
                  id="proj-framework"
                  type="text"
                  value={form.framework}
                  onChange={(e) => updateField('framework', e.target.value)}
                  placeholder="PyTorch / XGBoost"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                {errors.framework && <p className="text-xs text-rose-600 mt-1">{errors.framework}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-4 gap-4">
              <div>
                <label htmlFor="proj-metric-label" className="block text-xs font-medium text-slate-700 mb-1">
                  Metric Name
                </label>
                <input
                  id="proj-metric-label"
                  type="text"
                  value={form.metricLabel}
                  onChange={(e) => updateField('metricLabel', e.target.value)}
                  placeholder="F1 Score"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                {errors.metricLabel && <p className="text-xs text-rose-600 mt-1">{errors.metricLabel}</p>}
              </div>

              <div>
                <label htmlFor="proj-metric-val" className="block text-xs font-medium text-slate-700 mb-1">
                  Metric Value
                </label>
                <input
                  id="proj-metric-val"
                  type="text"
                  value={form.metricValue}
                  onChange={(e) => updateField('metricValue', e.target.value)}
                  placeholder="93.4%"
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-lg"
                />
                {errors.metricValue && <p className="text-xs text-rose-600 mt-1">{errors.metricValue}</p>}
              </div>

              <div>
                <label htmlFor="proj-latency" className="block text-xs font-medium text-slate-700 mb-1">
                  Latency (ms)
                </label>
                <input
                  id="proj-latency"
                  type="number"
                  min={0}
                  max={100000}
                  value={form.latencyMs}
                  onChange={(e) => updateField('latencyMs', e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-lg"
                />
                {errors.latencyMs && <p className="text-xs text-rose-600 mt-1">{errors.latencyMs}</p>}
              </div>

              <div>
                <label htmlFor="proj-arch" className="block text-xs font-medium text-slate-700 mb-1">
                  Architecture
                </label>
                <input
                  id="proj-arch"
                  type="text"
                  value={form.architecture}
                  onChange={(e) => updateField('architecture', e.target.value)}
                  placeholder="ConvNeXt + U-Net"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                {errors.architecture && <p className="text-xs text-rose-600 mt-1">{errors.architecture}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="proj-methodology" className="block text-xs font-medium text-slate-700 mb-1">
                Methodology &amp; Validation Notes
              </label>
              <textarea
                id="proj-methodology"
                rows={3}
                value={form.methodology}
                onChange={(e) => updateField('methodology', e.target.value)}
                placeholder="Describe feature engineering, loss functions, split strategy, and key ablations."
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
              {errors.methodology && <p className="text-xs text-rose-600 mt-1">{errors.methodology}</p>}
            </div>

            <div>
              <label htmlFor="proj-code" className="block text-xs font-medium text-slate-700 mb-1">
                Reproducible Code Snippet
              </label>
              <textarea
                id="proj-code"
                rows={4}
                value={form.codeSnippet}
                onChange={(e) => updateField('codeSnippet', e.target.value)}
                placeholder="import torch..."
                className="w-full px-3 py-2 text-xs font-mono border border-slate-200 rounded-lg"
              />
              {errors.codeSnippet && <p className="text-xs text-rose-600 mt-1">{errors.codeSnippet}</p>}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="proj-repo" className="block text-xs font-medium text-slate-700 mb-1">
                  Repository URL (Optional)
                </label>
                <input
                  id="proj-repo"
                  type="url"
                  value={form.repoUrl}
                  onChange={(e) => updateField('repoUrl', e.target.value)}
                  placeholder="https://github.com/diynosk/..."
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                {errors.repoUrl && <p className="text-xs text-rose-600 mt-1">{errors.repoUrl}</p>}
              </div>

              <div>
                <label htmlFor="proj-notebook" className="block text-xs font-medium text-slate-700 mb-1">
                  Notebook URL (Optional)
                </label>
                <input
                  id="proj-notebook"
                  type="url"
                  value={form.notebookUrl}
                  onChange={(e) => updateField('notebookUrl', e.target.value)}
                  placeholder="https://github.com/diynosk/.../eval.ipynb"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                {errors.notebookUrl && <p className="text-xs text-rose-600 mt-1">{errors.notebookUrl}</p>}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-blue-600 disabled:opacity-50 transition-colors cursor-pointer"
              >
                {submitting
                  ? 'Publishing...'
                  : editingProject
                    ? 'Save Changes'
                    : 'Publish to Diynosk'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
