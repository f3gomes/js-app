import { Briefcase } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <Briefcase size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            JobFinder
          </span>
        </div>
        <nav className="hidden md:flex gap-6">
          <a
            href="#"
            className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
          >
            Vagas
          </a>
          <a
            href="#"
            className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
          >
            Empresas
          </a>
          <a
            href="#"
            className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
          >
            Salários
          </a>
        </nav>
        <div className="flex items-center gap-4">
          <button className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors hidden sm:block">
            Entrar
          </button>
          <button className="rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all">
            Para Empresas
          </button>
        </div>
      </div>
    </header>
  );
}
