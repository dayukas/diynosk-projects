import { useState } from 'react';
import { GitCompare, Star } from 'lucide-react';
import type { DsProject } from '../types/project';
import { CurvePreview } from './CurvePreview';

interface ProjectCardProps {
  project: DsProject;
  isStarred: boolean;
  isCompared: boolean;
  onSelect: (project: DsProject) => void;
  onToggleStar: (project: DsProject) => void;
  onToggleCompare: (projectId: string) => void;
}

export function ProjectCard({
  project,
  isStarred,
  isCompared,
  onSelect,
  onToggleStar,
  onToggleCompare,
}: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col hover:border-slate-300 transition-colors">
      {/* 4:3 visual showcase or analytical curve */}
      <div className="aspect-[4/3] bg-slate-100 border-b border-slate-200/80 overflow-hidden">
        {project.imageUrl && !imgFailed ? (
          <img
            src={project.imageUrl}
            alt={project.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <CurvePreview
            points={project.curvePoints}
            metricLabel={project.metricLabel}
            metricValue={project.metricValue}
            title={project.title}
          />
        )}
      </div>

      {/* Card body */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Clean unboxed metadata (zero pills) */}
        <div className="flex items-center gap-1.5 flex-wrap text-xs text-slate-500 mb-2.5">
          <span className="font-medium text-slate-700">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.framework}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{project.latencyMs} ms</span>
        </div>

        <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug mb-2">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left hover:text-blue-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
          >
            {project.title}
          </button>
        </h3>

        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-5">
          {project.summary}
        </p>

        {/* Bottom metric + actions */}
        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-slate-500 truncate">
              {project.metricLabel}:{' '}
              <span className="font-mono tabular-nums font-semibold text-slate-900">
                {project.metricValue}
              </span>
            </p>
            <p className="text-xs text-slate-400 truncate mt-0.5">{project.authorName}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleCompare(project.id)}
              aria-pressed={isCompared}
              aria-label={isCompared ? `Remove ${project.title} from comparison` : `Compare ${project.title}`}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                isCompared
                  ? 'bg-blue-50 border-blue-200 text-blue-700'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" aria-hidden="true" />
              {isCompared ? 'Selected' : 'Compare'}
            </button>

            <button
              type="button"
              onClick={() => onToggleStar(project)}
              aria-pressed={isStarred}
              aria-label={isStarred ? `Unstar ${project.title}` : `Star ${project.title}`}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono tabular-nums font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                isStarred
                  ? 'bg-slate-900 border-slate-900 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${isStarred ? 'fill-current' : ''}`} aria-hidden="true" />
              {project.starsCount}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
