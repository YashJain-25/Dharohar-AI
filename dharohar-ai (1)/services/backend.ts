import { db } from './db';
import { User, RestorationResult } from '../types';

/**
 * Backend API Service
 * Simulates network requests to a remote server.
 */
const LATENCY = 800; // Simulated ms delay

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  auth: {
    register: async (name: string, email: string): Promise<User> => {
      await sleep(LATENCY);
      
      // Check if user already exists
      const existing = db.findOne<User>('users', u => u.email === email);
      if (existing) return existing;

      const newUser = db.insert<User>('users', { name, email } as any);
      return newUser;
    },

    login: async (email: string): Promise<User | null> => {
      await sleep(LATENCY);
      return db.findOne<User>('users', u => u.email === email);
    }
  },

  restorations: {
    save: async (userId: string, result: RestorationResult): Promise<RestorationResult> => {
      await sleep(LATENCY);
      return db.insert<RestorationResult>('restorations', { ...result, userId } as any);
    },

    getHistory: async (userId: string): Promise<RestorationResult[]> => {
      await sleep(LATENCY);
      const all = db.findAll<RestorationResult>('restorations');
      // If we're guest, we might want to see all recent or just the guest ones
      return (all as any[])
        .filter(r => r.userId === userId || userId === 'guest-user')
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, 5);
    }
  }
};