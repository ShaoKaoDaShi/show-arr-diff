import React from 'react';
import { getObjectDiff, getStatusColor, getStatusBgColor } from '../utils/diffUtils';

interface ObjectDiffProps {
  oldObj: Record<string, any>;
  newObj: Record<string, any>;
  label?: string;
}

export const ObjectDiff: React.FC<ObjectDiffProps> = ({ oldObj, newObj, label }) => {
  const diff = getObjectDiff(oldObj, newObj);

  return (
    <div className="space-y-2">
      {label && <h3 className="text-sm font-medium text-gray-700 mb-2">{label}</h3>}
      <div className="space-y-2">
        {Object.entries(diff).map(([key, { oldValue, newValue, status }]) => (
          <div
            key={key}
            className={`px-4 py-3 rounded-md border ${getStatusBgColor(status)}`}
          >
            <div className={`font-medium ${getStatusColor(status)}`}>{key}</div>
            {status === 'modified' ? (
              <div className="mt-1 font-mono text-sm">
                <div className="text-red-600 line-through">{JSON.stringify(oldValue)}</div>
                <div className="text-green-600">{JSON.stringify(newValue)}</div>
              </div>
            ) : (
              <div className={`mt-1 font-mono text-sm ${getStatusColor(status)}`}>
                {JSON.stringify(status === 'deleted' ? oldValue : newValue)}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};