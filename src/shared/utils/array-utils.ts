// Array utility functions

export const uniqueBy = <T, K>(array: T[], keyFn: (item: T) => K): T[] => {
  const seen = new Set<K>();
  return array.filter(item => {
    const key = keyFn(item);
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
};

export const groupBy = <T, K extends string | number>(
  array: T[],
  keyFn: (item: T) => K
): Record<K, T[]> => {
  return array.reduce((groups, item) => {
    const key = keyFn(item);
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(item);
    return groups;
  }, {} as Record<K, T[]>);
};

export const sortBy = <T>(
  array: T[],
  keyFn: (item: T) => string | number,
  direction: 'asc' | 'desc' = 'asc'
): T[] => {
  return [...array].sort((a, b) => {
    const aVal = keyFn(a);
    const bVal = keyFn(b);
    
    if (aVal < bVal) return direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return direction === 'asc' ? 1 : -1;
    return 0;
  });
};

export const findById = <T extends { id: string }>(array: T[], id: string): T | undefined => {
  return array.find(item => item.id === id);
};

export const findIndexById = <T extends { id: string }>(array: T[], id: string): number => {
  return array.findIndex(item => item.id === id);
};

export const updateById = <T extends { id: string }>(
  array: T[],
  id: string,
  updates: Partial<T>
): T[] => {
  return array.map(item => 
    item.id === id ? { ...item, ...updates } : item
  );
};

export const removeById = <T extends { id: string }>(array: T[], id: string): T[] => {
  return array.filter(item => item.id !== id);
};

export const chunk = <T>(array: T[], size: number): T[][] => {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
};

export const shuffle = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const isEmpty = <T>(array: T[]): boolean => {
  return array.length === 0;
};

export const isNotEmpty = <T>(array: T[]): boolean => {
  return array.length > 0;
};
