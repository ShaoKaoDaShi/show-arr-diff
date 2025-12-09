import { DiffItem, DiffStatus, ObjectDiff } from '../types/diff';

export const getArrayDiffItems = <T>(oldArray: T[], newArray: T[]): DiffItem<T>[] => {
  const allItems = new Set([...oldArray, ...newArray]);
  return Array.from(allItems).map(item => ({
    value: item,
    status: !oldArray.includes(item)
      ? 'added'
      : !newArray.includes(item)
        ? 'deleted'
        : 'unchanged'
  }));
};

export const getObjectDiff = (oldObj: Record<string, any>, newObj: Record<string, any>): ObjectDiff => {
  const allKeys = new Set([...Object.keys(oldObj), ...Object.keys(newObj)]);
  const diff: ObjectDiff = {};

  allKeys.forEach(key => {
    const oldValue = oldObj[key];
    const newValue = newObj[key];

    if (!(key in oldObj)) {
      diff[key] = { newValue, status: 'added' };
    } else if (!(key in newObj)) {
      diff[key] = { oldValue, status: 'deleted' };
    } else if (JSON.stringify(oldValue) !== JSON.stringify(newValue)) {
      diff[key] = { oldValue, newValue, status: 'modified' };
    } else {
      diff[key] = { oldValue, status: 'unchanged' };
    }
  });

  return diff;
};

export const getStatusColor = (status: DiffStatus): string => {
  switch (status) {
    case 'added':
      return 'text-green-600';
    case 'deleted':
      return 'text-red-600';
    case 'modified':
      return 'text-amber-600';
    default:
      return 'text-gray-600';
  }
};

export const getStatusBgColor = (status: DiffStatus): string => {
  switch (status) {
    case 'added':
      return 'bg-green-50 border-green-200';
    case 'deleted':
      return 'bg-red-50 border-red-200';
    case 'modified':
      return 'bg-amber-50 border-amber-200';
    default:
      return 'bg-gray-50 border-gray-200';
  }
};