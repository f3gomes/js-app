import { JobCard } from "./JobCard";
import type { Job } from "../types";

interface JobListProps {
  jobs: Job[];
  onApply: (job: Job) => void;
}

export function JobList({ jobs, onApply }: JobListProps) {
  if (jobs.length === 0) {
    return (
      <div className="text-center py-24 px-6 mx-auto max-w-2xl">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-6 text-slate-400">
          <svg
            className="w-8 h-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">
          Nenhuma vaga encontrada
        </h3>
        <p className="text-slate-500">
          Não conseguimos encontrar vagas que correspondam aos seus filtros no
          momento. Tente buscar por outros termos ou categorias.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Vagas Disponíveis</h2>
        <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
          {jobs.length} {jobs.length === 1 ? "vaga" : "vagas"}
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} onApply={onApply} />
        ))}
      </div>
    </div>
  );
}
