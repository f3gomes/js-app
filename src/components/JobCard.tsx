import { MapPin, Clock, DollarSign, Building } from "lucide-react";
import type { Job } from "../types";

interface JobCardProps {
  job: Job;
  onApply: (job: Job) => void;
}

export function JobCard({ job, onApply }: JobCardProps) {
  return (
    <div className="group bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-100/50 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full relative overflow-hidden">
      {/* Decorative gradient corner */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-linear-to-br from-indigo-50 to-blue-50 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="flex items-start justify-between gap-4 mb-6 relative z-10">
        <div className="flex items-center gap-4">
          {job.logoUrl ? (
            <img
              src={job.logoUrl}
              alt={`Logo da ${job.company}`}
              className="w-14 h-14 rounded-2xl object-cover ring-1 ring-slate-100"
            />
          ) : (
            <div className="w-14 min-w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 ring-1 ring-indigo-100">
              <Building size={24} />
            </div>
          )}
          <div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
              {job.title}
            </h3>
            <p className="text-sm font-medium text-slate-500">{job.company}</p>
          </div>
        </div>
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 whitespace-nowrap">
          {job.type}
        </span>
      </div>

      <div className="grow relative z-10">
        <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 mb-6">
          {job.description}
        </p>
      </div>

      <div className="flex flex-col gap-4 mt-auto relative z-10">
        <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-slate-500">
          <div className="flex items-center gap-1.5">
            <MapPin size={16} className="text-slate-400" />
            <span className="truncate">{job.location}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <DollarSign size={16} className="text-slate-400" />
            <span className="truncate">{job.salary}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={16} className="text-slate-400" />
            <span>{job.postedAt}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 mt-2">
          <button
            onClick={() => onApply(job)}
            className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-600 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all active:scale-[0.98]"
          >
            Candidatar-se agora
          </button>
        </div>
      </div>
    </div>
  );
}
