import * as Icons from "lucide-react";
import type { Category } from "../types";

interface CategoryFilterProps {
  categories: Category[];
  selectedCategoryId: string;
  onSelectCategory: (id: string) => void;
}

export function CategoryFilter({
  categories,
  selectedCategoryId,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div className="w-full overflow-x-auto pb-4 hide-scrollbar">
      <div className="flex items-center gap-3 min-w-max px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        {categories.map((category) => {
          // Dynamically get the icon component from lucide-react
          // Use any for simplicity here to avoid complex typing for dynamic icons
          const IconComponent = (Icons as any)[category.iconName];

          const isSelected = selectedCategoryId === category.id;

          return (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`
                flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-medium transition-all duration-200
                ${
                  isSelected
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-200 ring-2 ring-indigo-600 ring-offset-2 ring-offset-slate-50"
                    : "bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200"
                }
              `}
            >
              {IconComponent && (
                <IconComponent
                  size={18}
                  className={isSelected ? "text-white" : "text-slate-400"}
                />
              )}
              {category.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
