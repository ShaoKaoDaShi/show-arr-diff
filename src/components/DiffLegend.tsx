import React from 'react';

export const DiffLegend: React.FC = () => {
  return (
    <div className="flex items-center gap-4 mb-6">
      <div className="flex items-center gap-2">
        <span className="inline-block w-3 h-3 bg-green-100 border border-green-400 rounded-full"/>
        <span className="text-sm text-gray-600">Added</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="inline-block w-3 h-3 bg-red-100 border border-red-400 rounded-full"/>
        <span className="text-sm text-gray-600">Deleted</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="inline-block w-3 h-3 bg-amber-100 border border-amber-400 rounded-full"/>
        <span className="text-sm text-gray-600">Modified</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="inline-block w-3 h-3 bg-gray-100 border border-gray-300 rounded-full"/>
        <span className="text-sm text-gray-600">Unchanged</span>
      </div>
    </div>
  );
};