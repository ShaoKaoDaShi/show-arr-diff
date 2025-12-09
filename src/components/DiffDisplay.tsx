import React from 'react';
import { DiffLegend } from './DiffLegend';
import { ArrayDiff } from './ArrayDiff';
import { ObjectDiff } from './ObjectDiff';

interface DiffDisplayProps {
  oldArray?: any[];
  newArray?: any[];
  oldObject?: Record<string, any>;
  newObject?: Record<string, any>;
  oldConstants?: Record<string, any>;
  newConstants?: Record<string, any>;
}

export const DiffDisplay: React.FC<DiffDisplayProps> = ({
  oldArray,
  newArray,
  oldObject,
  newObject,
  oldConstants,
  newConstants,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <DiffLegend />
      <div className="space-y-8">
        {oldArray && newArray && (
          <ArrayDiff
            oldArray={oldArray}
            newArray={newArray}
            label="Array Differences"
          />
        )}
        {oldObject && newObject && (
          <ObjectDiff
            oldObj={oldObject}
            newObj={newObject}
            label="Object Differences"
          />
        )}
        {oldConstants && newConstants && (
          <ObjectDiff
            oldObj={oldConstants}
            newObj={newConstants}
            label="Constant Differences"
          />
        )}
      </div>
    </div>
  );
};