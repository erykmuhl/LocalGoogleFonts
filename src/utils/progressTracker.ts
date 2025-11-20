import type { UserProgress, ProgressStatus } from '../types/anatomy';

const DB_NAME = 'AnatoRushDB';
const DB_VERSION = 1;
const STORE_NAME = 'progress';

class ProgressTracker {
  private db: IDBDatabase | null = null;

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'moduleId' });
          store.createIndex('status', 'status', { unique: false });
          store.createIndex('lastAttempt', 'lastAttempt', { unique: false });
        }
      };
    });
  }

  async saveProgress(progress: UserProgress): Promise<void> {
    if (!this.db) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.put(progress);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async getProgress(moduleId: string): Promise<UserProgress | null> {
    if (!this.db) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(moduleId);

      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  }

  async getAllProgress(): Promise<UserProgress[]> {
    if (!this.db) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.getAll();

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async updateModuleProgress(
    moduleId: string,
    score: number,
    accuracy: number
  ): Promise<void> {
    const existing = await this.getProgress(moduleId);

    const progress: UserProgress = {
      moduleId,
      status: this.calculateStatus(accuracy),
      accuracy,
      lastAttempt: new Date(),
      bestScore: existing ? Math.max(existing.bestScore, score) : score,
      attempts: existing ? existing.attempts + 1 : 1
    };

    await this.saveProgress(progress);
  }

  private calculateStatus(accuracy: number): ProgressStatus {
    if (accuracy >= 90) return 'mastered';
    if (accuracy >= 50) return 'started';
    return 'unknown';
  }

  async clearAllProgress(): Promise<void> {
    if (!this.db) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.clear();

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  // Get overall progress percentage
  async getOverallProgress(): Promise<number> {
    const allProgress = await this.getAllProgress();
    if (allProgress.length === 0) return 0;

    const totalAccuracy = allProgress.reduce((sum, p) => sum + p.accuracy, 0);
    return Math.round(totalAccuracy / allProgress.length);
  }
}

export const progressTracker = new ProgressTracker();
