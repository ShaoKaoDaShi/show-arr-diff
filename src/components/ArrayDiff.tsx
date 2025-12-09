import React from 'react';
import { getArrayDiffItems, getStatusColor, getStatusBgColor } from '../utils/diffUtils';

interface ArrayDiffProps {
  oldArray: any[];
  newArray: any[];
  label?: string;
}

export const ArrayDiff: React.FC<ArrayDiffProps> = ({ oldArray, newArray, label }) => {
  const diffItems = getArrayDiffItems(oldArray, newArray);

  return (
    <div className="space-y-2">
      {label && <h3 className="text-sm font-medium text-gray-700 mb-2">{label}</h3>}
      <div className="flex flex-wrap gap-2 font-mono text-sm">
        {diffItems.map((item, index) => (
          <span
            key={index}
            className={`px-3 py-1.5 rounded-md border ${getStatusColor(item.status)} 
              ${getStatusBgColor(item.status)}`}
          >
            {String(item.value)}
          </span>
        ))}
      </div>
    </div>
  );
};