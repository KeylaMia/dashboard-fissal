import { Badge } from "./ui/badge";

export interface CategoryOption {
  id?: number | string;
  nombre: string;
}

interface FilterBarProps {
  categories: CategoryOption[];
  activeCategoryId?: number | string;
  onCategoryChange: (id?: number | string) => void;
}

export function FilterBar({ categories, activeCategoryId, onCategoryChange }: FilterBarProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {/* Botón "Todos" */}
      <Badge
        variant={activeCategoryId === undefined ? "default" : "outline"}
        className={`cursor-pointer whitespace-nowrap ${
          activeCategoryId === undefined
            ? "bg-orange-500 hover:bg-orange-600 text-white"
            : "hover:bg-gray-100"
        }`}
        onClick={() => onCategoryChange(undefined)}
      >
        Todos
      </Badge>

      {/* Botones dinámicos mapeados con el ID real de la API */}
      {categories.map((category) => (
        <Badge
          key={category.id ?? category.nombre}
          variant={activeCategoryId === category.id ? "default" : "outline"}
          className={`cursor-pointer whitespace-nowrap ${
            activeCategoryId === category.id
              ? "bg-orange-500 hover:bg-orange-600 text-white"
              : "hover:bg-gray-100"
          }`}
          onClick={() => onCategoryChange(category.id)}
        >
          {category.nombre}
        </Badge>
      ))}
    </div>
  );
}