import { useState, useMemo } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { CategoryFilter } from "./components/CategoryFilter";
import { JobList } from "./components/JobList";
import { ApplicationModal } from "./components/ApplicationModal";
import { mockJobs, categories } from "./data/mockData";
import type { Job } from "./types";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("all");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredJobs = useMemo(() => {
    return mockJobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategoryId === "all" || job.categoryId === selectedCategoryId;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategoryId]);

  const handleApply = (job: Job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans relative">
      <Header />

      <main className="grow">
        <Hero searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <div className="bg-slate-50 border-t border-slate-100 py-6">
          <CategoryFilter
            categories={categories}
            selectedCategoryId={selectedCategoryId}
            onSelectCategory={setSelectedCategoryId}
          />
        </div>

        <JobList jobs={filteredJobs} onApply={handleApply} />
      </main>

      <footer className="bg-white border-t border-slate-200 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500 text-sm">
          <p>
            © {new Date().getFullYear()} JobFinder. Todos os direitos
            reservados.
          </p>
        </div>
      </footer>

      <ApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        job={selectedJob}
      />
    </div>
  );
}

export default App;
