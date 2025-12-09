export type DiffStatus = 'added' | 'deleted' | 'unchanged' | 'modified';

export interface DiffItem<T> {
  value: T;
  status: DiffStatus;
  oldValue?: T;
}

export interface ObjectDiff {
  [key: string]: {
    oldValue?: any;
    newValue?: any;
    status: DiffStatus;
  };
}