import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Pencil, Star, Trash2, X } from 'lucide-react';
import type { DsProject } from '../types/project';
import { isValidSafeUrl } from '../utils/projectLogic';
import { CurvePreview } from './CurvePreview';

interface ProjectDetailModalProps {
  project: DsProject | null;
  isStarred: boolean;
  canEdit: boolean;
  onClose: () => void;
  onToggleStar: (project: DsProject) => void;
  onEdit: (project: DsProject) => void;
  onDelete: (project: DsProject) => void;
}

export function ProjectDetailModal({
  project,
  isStarred,
  canEdit,
  onClose,
  onToggleStar,
  onEdit,
  onDelete,
}: ProjectDetailModalProps) {
  const [copied, setCopied] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setCopied(false);
    setImgFailed(false);
    setConfirmDelete(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(project.codeSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const safeRepoUrl = project.repoUrl && isValidSafeUrl(project.repoUrl) ? project.repoUrl : '';
  const safeNotebookUrl =
    project.notebookUrl && isValidSafeUrl(project.notebookUrl) ? project.notebookUrl : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-500 min-w-0 truncate">
            <span className="font-medium text-slate-800">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.framework}</span>
            <span aria-hidden="true">·</span>
            <span>{project.authorName}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleStar(project)}
              aria-pressed={isStarred}
              aria-label={isStarred ? `Unstar ${project.title}` : `Star ${project.title}`}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono tabular-nums font-medium rounded-lg border transition-colors cursor-pointer ${
                isStarred
                  ? 'bg-slate-900 border-slate-900 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${isStarred ? 'fill-current' : ''}`} aria-hidden="true" />
              {project.starsCount}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-8">
          <div>
            <h2
              id="detail-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3"
            >
              {project.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">{project.summary}</p>
          </div>

          {/* 4-cell technical specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-slate-200">
            <div>
              <p className="text-xs text-slate-500 mb-1">{project.metricLabel}</p>
              <p className="font-mono tabular-nums text-xl font-semibold text-blue-600">
                {project.metricValue}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1">Inference Latency</p>
              <p className="font-mono tabular-nums text-xl font-semibold text-slate-900">
                {project.latencyMs} <span className="text-xs font-normal text-slate-500">ms</span>
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1">Architecture</p>
              <p className="text-sm font-semibold text-slate-900">{project.architecture}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1">Dataset</p>
              <p className="text-sm font-semibold text-slate-900">{project.datasetName}</p>
              <p className="text-xs font-mono tabular-nums text-slate-500">{project.datasetSize}</p>
            </div>
          </div>

          {/* Visual + Interactive Curve */}
          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            {project.imageUrl && !imgFailed ? (
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3]">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 flex flex-col justify-center">
                <p className="text-xs text-slate-500 mb-2">Experiment Context</p>
                <p className="text-sm font-semibold text-slate-900 mb-1">{project.architecture}</p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Trained and benchmarked on {project.datasetName} ({project.datasetSize}) using {project.framework}.
                </p>
              </div>
            )}

            <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
              <CurvePreview
                points={project.curvePoints}
                metricLabel={project.metricLabel}
                metricValue={project.metricValue}
                title={project.title}
                interactive
              />
            </div>
          </div>

          {/* Methodology */}
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-900 mb-2">
              Methodology &amp; Validation Notes
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
              {project.methodology}
            </p>
          </div>

          {/* Reproducible code */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-2">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Reproducible Implementation
              </h3>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy Code
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed">
              <code>{project.codeSnippet}</code>
            </pre>
          </div>

          {/* Links & author controls */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              {safeRepoUrl && (
                <a
                  href={safeRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:underline underline-offset-4"
                >
                  Source Repository
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {safeNotebookUrl && (
                <a
                  href={safeNotebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 hover:underline underline-offset-4"
                >
                  Evaluation Notebook
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            {canEdit && (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onEdit(project)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                  Edit Project
                </button>
                {!confirmDelete ? (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-600 border border-rose-200 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Delete
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onDelete(project)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-rose-600 rounded-lg hover:bg-rose-700 transition-colors cursor-pointer"
                  >
                    Confirm Delete
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
