import type { AppPersistedState, GalleryMediaItem, PracticeGroup } from '../types';

const STORAGE_KEY = 'fotovideo_assistant_state_v1';
const IDB_NAME = 'FotoVideoAssistantMediaDB';
const IDB_VERSION = 1;
const IDB_STORE = 'media_items';

export function createDefaultFatayatGroups(): PracticeGroup[] {
  const roles: PracticeGroup['members'][number]['role'][] = [
    'Content Director',
    'Photographer',
    'Videographer',
    'Talent',
    'Editor',
  ];

  return Array.from({ length: 8 }, (_, idx) => ({
    id: `group-${idx + 1}`,
    groupName: `Kelompok ${idx + 1} — PAC Fatayat NU Waru`,
    members: roles.map((role, mIdx) => ({
      role,
      name: `Peserta ${idx + 1}.${mIdx + 1}`,
    })),
  }));
}

export function createInitialAppState(): AppPersistedState {
  return {
    userName: 'Sahabat Kreator',
    theme: 'light',
    lastActiveModule: 'home',
    completedLessons: [],
    practicePhotoStatus: {},
    practiceVideoChecklist: {},
    practiceGroups: createDefaultFatayatGroups(),
    savedIdeas: [],
    savedShotLists: [],
    savedStoryboards: [],
    savedEvaluations: [],
    quizHistory: [],
  };
}

export function loadPersistedState(): AppPersistedState {
  const defaults = createInitialAppState();
  if (typeof window === 'undefined' || !window.localStorage) {
    return defaults;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<AppPersistedState>;
    return {
      ...defaults,
      ...parsed,
      practiceGroups:
        Array.isArray(parsed.practiceGroups) && parsed.practiceGroups.length > 0
          ? parsed.practiceGroups
          : defaults.practiceGroups,
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      savedIdeas: Array.isArray(parsed.savedIdeas) ? parsed.savedIdeas : [],
      savedShotLists: Array.isArray(parsed.savedShotLists) ? parsed.savedShotLists : [],
      savedStoryboards: Array.isArray(parsed.savedStoryboards) ? parsed.savedStoryboards : [],
      savedEvaluations: Array.isArray(parsed.savedEvaluations) ? parsed.savedEvaluations : [],
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
      practicePhotoStatus: parsed.practicePhotoStatus || {},
      practiceVideoChecklist: parsed.practiceVideoChecklist || {},
    };
  } catch {
    return defaults;
  }
}

export function savePersistedState(state: AppPersistedState): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors on lightweight state
  }
}

export function clearPersistedState(): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

// IndexedDB media storage (photos & videos never stored in localStorage)
function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB tidak didukung pada browser ini.'));
      return;
    }
    const request = indexedDB.open(IDB_NAME, IDB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Gagal membuka IndexedDB'));
  });
}

export async function saveMediaItem(item: GalleryMediaItem): Promise<void> {
  const db = await openMediaDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(item);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error || new Error('Gagal menyimpan media'));
    };
  });
}

export async function getAllMediaItems(): Promise<GalleryMediaItem[]> {
  try {
    const db = await openMediaDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).getAll();
      req.onsuccess = () => {
        db.close();
        const items = (req.result as GalleryMediaItem[]) || [];
        items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        resolve(items);
      };
      req.onerror = () => {
        db.close();
        reject(req.error || new Error('Gagal memuat galeri media'));
      };
    });
  } catch {
    return [];
  }
}

export async function updateMediaMetadata(
  id: string,
  updates: Partial<Pick<GalleryMediaItem, 'title' | 'caption' | 'technique'>>
): Promise<void> {
  const db = await openMediaDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    const store = tx.objectStore(IDB_STORE);
    const getReq = store.get(id);
    getReq.onsuccess = () => {
      const existing = getReq.result as GalleryMediaItem | undefined;
      if (!existing) {
        db.close();
        resolve();
        return;
      }
      store.put({ ...existing, ...updates });
    };
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error || new Error('Gagal memperbarui media'));
    };
  });
}

export async function deleteMediaItem(id: string): Promise<void> {
  const db = await openMediaDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).delete(id);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error || new Error('Gagal menghapus media'));
    };
  });
}

export async function clearAllMediaItems(): Promise<void> {
  try {
    const db = await openMediaDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).clear();
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error || new Error('Gagal mengosongkan galeri media'));
      };
    });
  } catch {
    // Ignore if unavailable
  }
}
