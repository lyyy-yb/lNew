import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Message {
  id: number;
  content: string;
  role: 'user' | 'assistant';
  timestamp: string;
}

interface Conversation {
  id: number;
  title: string;
  content: string;
  time: string;
  avatar: string;
  messages: Message[];
  createdAt: string;
  updatedAt: string;
}

interface ConversationState {
  conversations: Conversation[];
  addConversation: (conversation: Omit<Conversation, 'id' | 'createdAt' | 'updatedAt' | 'messages'>) => void;
  updateConversation: (id: number, conversation: Partial<Omit<Conversation, 'id' | 'createdAt' | 'updatedAt' | 'messages'>>) => void;
  deleteConversation: (id: number) => void;
  clearConversations: () => void;
  getConversationById: (id: number) => Conversation | undefined;
  addMessage: (conversationId: number, message: Omit<Message, 'id' | 'timestamp'>) => void;
}

const mockConversations: Conversation[] = [
  {
    id: 1,
    title: '关于人工智能的讨论',
    content: '我想了解人工智能的发展趋势...',
    time: '2026-01-29 14:30',
    avatar: '🤖',
    messages: [
      {
        id: 1,
        content: '我想了解人工智能的发展趋势...',
        role: 'user',
        timestamp: '2026-01-29 14:30:00',
      },
      {
        id: 2,
        content: '人工智能的发展趋势主要包括以下几个方面：\n1. 大模型的持续发展，模型规模和性能不断提升\n2. 多模态AI的兴起，能够处理文本、图像、音频等多种数据类型\n3. 边缘AI的普及，使得AI应用更加广泛\n4. 联邦学习等隐私计算技术的发展，解决数据隐私问题\n5. AI在各个行业的深度应用，如医疗、金融、制造等领域',
        role: 'assistant',
        timestamp: '2026-01-29 14:31:00',
      },
    ],
    createdAt: '2026-01-29T14:30:00Z',
    updatedAt: '2026-01-29T14:31:00Z',
  },
  {
    id: 2,
    title: '写作助手使用',
    content: '帮我写一篇关于环境保护的文章...',
    time: '2026-01-29 13:15',
    avatar: '✍️',
    messages: [
      {
        id: 1,
        content: '帮我写一篇关于环境保护的文章...',
        role: 'user',
        timestamp: '2026-01-29 13:15:00',
      },
      {
        id: 2,
        content: '# 环境保护：我们共同的责任\n\n随着人类社会的快速发展，环境问题日益严重，已经成为全球性的挑战。环境保护不仅关系到我们的生存质量，也关系到子孙后代的福祉。\n\n## 环境问题的现状\n\n当前，全球面临着气候变化、空气污染、水污染、土壤退化、生物多样性减少等诸多环境问题。这些问题相互交织，形成了复杂的环境危机网络。\n\n## 环境保护的重要性\n\n环境保护的重要性体现在多个方面：\n\n1. **生态平衡**：保护生态系统的平衡，维护生物多样性\n2. **人类健康**：减少环境污染对人类健康的危害\n3. **可持续发展**：为经济和社会的可持续发展提供基础\n4. **道德责任**：作为地球的守护者，我们有责任保护这个蓝色星球\n\n## 我们可以做什么\n\n环境保护需要每个人的参与，我们可以从以下几个方面做起：\n\n1. **减少碳排放**：选择绿色出行，节约能源\n2. **减少浪费**：垃圾分类，减少一次性用品的使用\n3. **支持环保产品**：选择环保认证的产品\n4. **参与环保活动**：加入环保组织，参与志愿活动\n5. **传播环保理念**：向身边的人宣传环保知识\n\n## 结语\n\n环境保护是一项长期而艰巨的任务，需要我们每个人的共同努力。让我们从现在做起，从身边的小事做起，为保护我们的地球家园贡献自己的一份力量。只有这样，我们才能留给子孙后代一个更加美好的世界。',
        role: 'assistant',
        timestamp: '2026-01-29 13:16:00',
      },
    ],
    createdAt: '2026-01-29T13:15:00Z',
    updatedAt: '2026-01-29T13:16:00Z',
  },
  {
    id: 3,
    title: '知识库查询',
    content: '查询产品文档中的常见问题...',
    time: '2026-01-29 11:45',
    avatar: '📚',
    messages: [
      {
        id: 1,
        content: '查询产品文档中的常见问题...',
        role: 'user',
        timestamp: '2026-01-29 11:45:00',
      },
      {
        id: 2,
        content: '根据产品文档，以下是常见问题及其解答：\n\n**Q1: 如何重置密码？**\nA: 您可以通过以下步骤重置密码：\n1. 点击登录页面的"忘记密码"链接\n2. 输入您的注册邮箱\n3. 查看邮箱中的重置链接\n4. 按照提示设置新密码\n\n**Q2: 如何更改个人信息？**\nA: 登录后，点击右上角的头像，选择"个人设置"，在个人信息页面可以修改您的个人信息。\n\n**Q3: 如何联系客服？**\nA: 您可以通过以下方式联系客服：\n- 在线客服：工作日 9:00-18:00\n- 邮箱：support@example.com\n- 电话：400-123-4567\n\n**Q4: 如何取消订阅？**\nA: 登录后，进入"订阅管理"页面，点击"取消订阅"按钮，按照提示完成操作。\n\n如果您有其他问题，请随时联系我们的客服团队。',
        role: 'assistant',
        timestamp: '2026-01-29 11:46:00',
      },
    ],
    createdAt: '2026-01-29T11:45:00Z',
    updatedAt: '2026-01-29T11:46:00Z',
  },
];

export const useConversationStore = create<ConversationState>()(
  persist(
    (set, get) => ({
      conversations: mockConversations,
      addConversation: (conversation) => {
        const newConversation: Conversation = {
          ...conversation,
          id: Date.now(),
          messages: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({ conversations: [newConversation, ...state.conversations] }));
      },
      updateConversation: (id, conversation) => {
        set((state) => ({
          conversations: state.conversations.map((c) =>
            c.id === id
              ? {
                  ...c,
                  ...conversation,
                  updatedAt: new Date().toISOString(),
                }
              : c
          ),
        }));
      },
      deleteConversation: (id) => {
        set((state) => ({ conversations: state.conversations.filter((c) => c.id !== id) }));
      },
      clearConversations: () => {
        set({ conversations: [] });
      },
      getConversationById: (id) => {
        return get().conversations.find((c) => c.id === id);
      },
      addMessage: (conversationId, message) => {
        set((state) => ({
          conversations: state.conversations.map((c) =>
            c.id === conversationId
              ? {
                  ...c,
                  messages: [
                    ...c.messages,
                    {
                      ...message,
                      id: Date.now(),
                      timestamp: new Date().toISOString(),
                    },
                  ],
                  updatedAt: new Date().toISOString(),
                }
              : c
          ),
        }));
      },
    }),
    {
      name: 'conversation-storage',
    }
  )
);
