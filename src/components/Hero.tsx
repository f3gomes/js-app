import { Search } from "lucide-react";

interface HeroProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export function Hero({ searchTerm, setSearchTerm }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-white">
      {/* Decorative background shapes */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-indigo-50 opacity-50 blur-3xl" />
        <div className="absolute top-40 -left-20 w-72 h-72 rounded-full bg-blue-50 opacity-50 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 flex flex-col items-center text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Encontre o trabalho <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-600 to-blue-500">
            dos seus sonhos
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Milhares de vagas nas melhores empresas do Brasil. Busque por cargo,
          palavra-chave ou categoria e dê o próximo passo na sua carreira.
        </p>

        <div className="mt-10 flex w-full max-w-2xl items-center gap-2 rounded-full bg-white p-2 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100">
          <div className="relative grow flex items-center">
            <Search className="absolute left-4 h-5 w-5 text-slate-400" />
            <input
              type="text"
              className="w-full rounded-full border-0 bg-transparent py-3.5 pl-11 pr-4 text-slate-900 focus:ring-0 placeholder:text-slate-400 text-base outline-none"
              placeholder="Ex: React, Designer, Vendas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="hidden sm:block rounded-full bg-indigo-600 px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all">
            Buscar
          </button>
        </div>
      </div>
    </div>
  );
}
