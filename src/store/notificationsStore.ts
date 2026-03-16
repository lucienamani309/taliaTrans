import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface NotificationsState {
  readIds: Record<string, true>;
  markRead: (id: string) => void;
  markAllRead: (ids: string[]) => void;
  clearRead: () => void;
}

export const useNotificationsStore = create<NotificationsState>()(
  persist(
    (set, get) => ({
      readIds: {},
      markRead: (id: string) =>
        set({
          readIds: { ...get().readIds, [id]: true }
        }),
      markAllRead: (ids: string[]) => {
        const next = { ...get().readIds };
        ids.forEach((id) => {
          next[id] = true;
        });
        set({ readIds: next });
      },
      clearRead: () => set({ readIds: {} })
    }),
    {
      name: 'talia-trans-notifications',
      storage: createJSONStorage(() => localStorage)
    }
  )
);

