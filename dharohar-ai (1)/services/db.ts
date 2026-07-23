
/**
 * Mock Database Service
 * Simulates a persistent database using localStorage.
 */
const DB_PREFIX = 'dharohar_db_';

export const db = {
  // Generic collection operations
  insert: <T>(collection: string, data: T): T => {
    const table = db.findAll<T>(collection);
    const newItem = { ...data, id: (data as any).id || Date.now().toString() };
    table.push(newItem);
    localStorage.setItem(DB_PREFIX + collection, JSON.stringify(table));
    return newItem;
  },

  findAll: <T>(collection: string): T[] => {
    const data = localStorage.getItem(DB_PREFIX + collection);
    return data ? JSON.parse(data) : [];
  },

  findOne: <T>(collection: string, predicate: (item: T) => boolean): T | null => {
    const table = db.findAll<T>(collection);
    return table.find(predicate) || null;
  },

  update: <T>(collection: string, id: string, data: Partial<T>): T | null => {
    const table = db.findAll<T>(collection);
    const index = table.findIndex((item: any) => item.id === id);
    if (index === -1) return null;
    table[index] = { ...table[index], ...data };
    localStorage.setItem(DB_PREFIX + collection, JSON.stringify(table));
    return table[index];
  }
};
