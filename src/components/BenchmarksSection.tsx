import type { DsProject } from '../types/project';
import { buildComparisonRows } from '../utils/projectLogic';

interface BenchmarksSectionProps {
  projects: DsProject[];
  compareIds: [string, string];
  onChangeCompareIds: (next: [string, string]) => void;
  onSelectProject: (project: DsProject) => void;
}

export function BenchmarksSection({
  projects,
  compareIds,
  onChangeCompareIds,
  onSelectProject,
}: BenchmarksSectionProps) {
  if (projects.length === 0) return null;

  const projectA = projects.find((p) => p.id === compareIds[0]) ?? projects[0];
  const projectB =
    projects.find((p) => p.id === compareIds[1]) ??
    projects[Math.min(1, projects.length - 1)];

  const rows = projectA && projectB ? buildComparisonRows(projectA, projectB) : [];

  return (
    <section id="benchmarks" className="py-16 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-blue-600 mb-2">Model Comparison &amp; Telemetry</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3">
            Cross-Experiment Benchmark Matrix
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Compare any two Diynosk experiments side-by-side across architecture, dataset scale, inference latency, and primary evaluation scores.
          </p>
        </div>

        {/* Interactive Side-by-Side Model Comparator */}
        {projects.length >= 2 && (
          <div className="mb-12">
            <div className="grid sm:grid-cols-2 gap-4 mb-5">
              <div>
                <label
                  htmlFor="compare-select-a"
                  className="block text-xs font-medium text-slate-600 mb-1.5"
                >
                  Model A
                </label>
                <select
                  id="compare-select-a"
                  value={projectA.id}
                  onChange={(e) => onChangeCompareIds([e.target.value, projectB.id])}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="compare-select-b"
                  className="block text-xs font-medium text-slate-600 mb-1.5"
                >
                  Model B
                </label>
                <select
                  id="compare-select-b"
                  value={projectB.id}
                  onChange={(e) => onChangeCompareIds([projectA.id, e.target.value])}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto bg-white border border-slate-200 rounded-2xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
                    <th className="py-3.5 px-4 font-medium">Dimension</th>
                    <th className="py-3.5 px-4 font-semibold text-slate-900">{projectA.title}</th>
                    <th className="py-3.5 px-4 font-semibold text-slate-900">{projectB.title}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {rows.map((row) => (
                    <tr key={row.dimension}>
                      <td className="py-3 px-4 text-slate-500 whitespace-nowrap">{row.dimension}</td>
                      <td
                        className={`py-3 px-4 font-mono tabular-nums ${
                          row.highlight === 'A' ? 'text-blue-600 font-semibold' : 'text-slate-800'
                        }`}
                      >
                        <span>{row.valueA}</span>
                        {row.highlight === 'A' && (
                          <span className="ml-2.5 font-sans text-xs font-medium text-blue-600">
                            · Best
                          </span>
                        )}
                      </td>
                      <td
                        className={`py-3 px-4 font-mono tabular-nums ${
                          row.highlight === 'B' ? 'text-blue-600 font-semibold' : 'text-slate-800'
                        }`}
                      >
                        <span>{row.valueB}</span>
                        {row.highlight === 'B' && (
                          <span className="ml-2.5 font-sans text-xs font-medium text-blue-600">
                            · Best
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Full Ledger Table */}
        <div className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-left border-collapse bg-white">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
                <th className="py-3.5 px-4 font-medium">Experiment</th>
                <th className="py-3.5 px-4 font-medium">Domain</th>
                <th className="py-3.5 px-4 font-medium">Framework</th>
                <th className="py-3.5 px-4 font-medium">Metric</th>
                <th className="py-3.5 px-4 font-medium text-right">Latency</th>
                <th className="py-3.5 px-4 font-medium text-right">Stars</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {projects.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-medium text-slate-900">
                    <button
                      type="button"
                      onClick={() => onSelectProject(p)}
                      className="text-left hover:text-blue-600 hover:underline underline-offset-4 cursor-pointer"
                    >
                      {p.title}
                    </button>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">{p.category}</td>
                  <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">{p.framework}</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums text-slate-800 whitespace-nowrap">
                    {p.metricLabel}: <span className="font-semibold">{p.metricValue}</span>
                  </td>
                  <td className="py-3.5 px-4 font-mono tabular-nums text-slate-700 text-right whitespace-nowrap">
                    {p.latencyMs} ms
                  </td>
                  <td className="py-3.5 px-4 font-mono tabular-nums text-slate-700 text-right whitespace-nowrap">
                    {p.starsCount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
