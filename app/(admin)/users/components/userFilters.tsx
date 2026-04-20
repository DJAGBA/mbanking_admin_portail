'use client';

interface UserFiltersProps {
  readonly search: string;
  readonly active?: boolean;
  readonly onSearchChange: (search: string) => void;
  readonly onActiveChange: (active?: boolean) => void;
}

export function UserFilters({
  search,
  active,
  onSearchChange,
  onActiveChange,
}: UserFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3 items-center">
      <span className="text-sm font-medium text-gray-700">Statut :</span>
      
      <button
        onClick={() => onActiveChange(undefined)}
        className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
          active === undefined
            ? 'bg-blue-600 text-white'
            : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
        }`}
      >
        Tous
      </button>
      
      <button
        onClick={() => onActiveChange(true)}
        className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
          active === true
            ? 'bg-green-600 text-white'
            : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
        }`}
      >
        Actifs
      </button>
      
      <button
        onClick={() => onActiveChange(false)}
        className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
          active === false
            ? 'bg-red-600 text-white'
            : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
        }`}
      >
        Inactifs
      </button>
    </div>
  );
}