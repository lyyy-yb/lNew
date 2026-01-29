import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Agent {
  id: number;
  name: string;
  description: string;
  avatar: string;
  createdAt: string;
  updatedAt: string;
}

interface AgentState {
  agents: Agent[];
  addAgent: (agent: Omit<Agent, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateAgent: (id: number, agent: Partial<Omit<Agent, 'id' | 'createdAt' | 'updatedAt'>>) => void;
  deleteAgent: (id: number) => void;
  getAgentById: (id: number) => Agent | undefined;
}

const mockAgents: Agent[] = [
  {
    id: 1,
    name: '客服智能体',
    description: '专业的客户服务智能体，能够解答客户问题',
    avatar: '💬',
    createdAt: '2026-01-28T10:00:00Z',
    updatedAt: '2026-01-28T10:00:00Z',
  },
  {
    id: 2,
    name: '写作助手',
    description: '帮助你撰写各种类型的文章和内容',
    avatar: '✍️',
    createdAt: '2026-01-27T14:30:00Z',
    updatedAt: '2026-01-27T14:30:00Z',
  },
  {
    id: 3,
    name: '知识库智能体',
    description: '基于知识库的问答智能体',
    avatar: '📚',
    createdAt: '2026-01-26T09:15:00Z',
    updatedAt: '2026-01-26T09:15:00Z',
  },
];

export const useAgentStore = create<AgentState>()(
  persist(
    (set, get) => ({
      agents: mockAgents,
      addAgent: (agent) => {
        const newAgent: Agent = {
          ...agent,
          id: Date.now(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({ agents: [...state.agents, newAgent] }));
      },
      updateAgent: (id, agent) => {
        set((state) => ({
          agents: state.agents.map((a) =>
            a.id === id
              ? {
                  ...a,
                  ...agent,
                  updatedAt: new Date().toISOString(),
                }
              : a
          ),
        }));
      },
      deleteAgent: (id) => {
        set((state) => ({ agents: state.agents.filter((a) => a.id !== id) }));
      },
      getAgentById: (id) => {
        return get().agents.find((a) => a.id === id);
      },
    }),
    {
      name: 'agent-storage',
    }
  )
);
