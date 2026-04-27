'use client';

import React from 'react';

interface UserFiltersProps {
  readonly active?: boolean;
  readonly onActiveChange: (active?: boolean) => void;
}

const FILTER_OPTIONS = [
  { 
    label: 'Tous', 
    value: undefined, 
    activeClass: 'bg-blue-600 text-white shadow-sm',
    inactiveClass: 'text-gray-500 hover:text-blue-600 hover:bg-blue-50/50' 
  },
  { 
    label: 'Actifs', 
    value: true, 
    activeClass: 'bg-green-600 text-white shadow-sm',
    inactiveClass: 'text-gray-500 hover:text-green-600 hover:bg-green-50/50' 
  },
  { 
    label: 'Inactifs', 
    value: false, 
    activeClass: 'bg-red-600 text-white shadow-sm',
    inactiveClass: 'text-gray-500 hover:text-red-600 hover:bg-red-50/50' 
  },
] as const;

export function UserFilters({
  active,
  onActiveChange,
}: UserFiltersProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-gray-500">Statut</span>
      
      <div 
        className="flex p-1 bg-gray-100 rounded-xl" 
        role="group" 
        aria-label="Filtrer par statut"
      >
        {FILTER_OPTIONS.map((opt) => {
          const isSelected = active === opt.value;
          
          return (
            <button
              key={String(opt.value)}
              onClick={() => onActiveChange(opt.value)}
              aria-pressed={isSelected}
              className={`
                px-5 py-1.5 text-sm font-medium rounded-lg 
                transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500
                ${isSelected ? opt.activeClass : opt.inactiveClass}
              `}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}