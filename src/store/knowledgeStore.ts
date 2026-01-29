import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface KnowledgeItem {
  id: number;
  title: string;
  type: string;
  size: string;
  updated: string;
  createdAt: string;
  content?: string;
}

interface KnowledgeState {
  knowledgeItems: KnowledgeItem[];
  addKnowledgeItem: (item: Omit<KnowledgeItem, 'id' | 'createdAt' | 'updated'>) => void;
  updateKnowledgeItem: (id: number, item: Partial<Omit<KnowledgeItem, 'id' | 'createdAt' | 'updated'>>) => void;
  deleteKnowledgeItem: (id: number) => void;
  getKnowledgeItemById: (id: number) => KnowledgeItem | undefined;
}

const mockKnowledgeItems: KnowledgeItem[] = [
  {
    id: 1,
    title: '产品文档',
    type: '文档',
    size: '2.5MB',
    updated: '2026-01-28',
    createdAt: '2026-01-28T10:00:00Z',
    content: '这是产品文档的内容...',
  },
  {
    id: 2,
    title: '技术手册',
    type: '文档',
    size: '1.8MB',
    updated: '2026-01-27',
    createdAt: '2026-01-27T14:30:00Z',
    content: '这是技术手册的内容...',
  },
  {
    id: 3,
    title: '常见问题',
    type: '文档',
    size: '1.2MB',
    updated: '2026-01-26',
    createdAt: '2026-01-26T09:15:00Z',
    content: '这是常见问题的内容...',
  },
];

export const useKnowledgeStore = create<KnowledgeState>()(
  persist(
    (set, get) => ({
      knowledgeItems: mockKnowledgeItems,
      addKnowledgeItem: (item) => {
        const newItem: KnowledgeItem = {
          ...item,
          id: Date.now(),
          createdAt: new Date().toISOString(),
          updated: new Date().toISOString().split('T')[0],
        };
        set((state) => ({ knowledgeItems: [...state.knowledgeItems, newItem] }));
      },
      updateKnowledgeItem: (id, item) => {
        set((state) => ({
          knowledgeItems: state.knowledgeItems.map((i) =>
            i.id === id
              ? {
                  ...i,
                  ...item,
                  updated: new Date().toISOString().split('T')[0],
                }
              : i
          ),
        }));
      },
      deleteKnowledgeItem: (id) => {
        set((state) => ({ knowledgeItems: state.knowledgeItems.filter((i) => i.id !== id) }));
      },
      getKnowledgeItemById: (id) => {
        return get().knowledgeItems.find((i) => i.id === id);
      },
    }),
    {
      name: 'knowledge-storage',
    }
  )
);
