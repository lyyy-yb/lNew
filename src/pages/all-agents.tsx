import { Button, Card, List, Avatar } from 'antd';
import { PlusOutlined, StarOutlined } from '@ant-design/icons';
import styles from './all-agents.less';

export default function AllAgentsPage() {
  const agents = [
    {
      id: 1,
      name: '客服智能体',
      description: '专业的客户服务智能体，能够解答客户问题',
      avatar: '💬',
      isFeatured: true,
    },
    {
      id: 2,
      name: '写作助手',
      description: '帮助你撰写各种类型的文章和内容',
      avatar: '✍️',
      isFeatured: false,
    },
    {
      id: 3,
      name: '知识库智能体',
      description: '基于知识库的问答智能体',
      avatar: '📚',
      isFeatured: false,
    },
    {
      id: 4,
      name: '代码助手',
      description: '帮助你编写和调试代码',
      avatar: '💻',
      isFeatured: true,
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>全部智能体</h1>
        <Button type="primary" icon={<PlusOutlined />} className={styles.addButton}>
          新建智能体
        </Button>
      </div>

      <div className={styles.agentsGrid}>
        {agents.map((agent) => (
          <Card key={agent.id} className={styles.agentCard}>
            <div className={styles.agentHeader}>
              <Avatar size={48} className={styles.agentAvatar}>{agent.avatar}</Avatar>
              {agent.isFeatured && <StarOutlined className={styles.featuredIcon} />}
            </div>
            <h3 className={styles.agentName}>{agent.name}</h3>
            <p className={styles.agentDescription}>{agent.description}</p>
            <Button type="primary" className={styles.useButton}>
              使用
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
