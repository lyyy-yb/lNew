import { useState } from 'react';
import { Button, Card, List, Avatar, Empty, Modal, Input, Form, message } from 'antd';
import { EditOutlined, DeleteOutlined, MoreOutlined, PlusOutlined } from '@ant-design/icons';
import { useAgentStore } from '@/store/agentStore';
import styles from './my-agents.less';

const { TextArea } = Input;

export default function MyAgentsPage() {
  const { agents, addAgent, updateAgent, deleteAgent } = useAgentStore();
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editingAgent, setEditingAgent] = useState({ id: 0, name: '', description: '', avatar: '' });
  const [form] = Form.useForm();

  const handleAddAgent = () => {
    form.resetFields();
    setIsAddModalVisible(true);
  };

  const handleEditAgent = (agent: any) => {
    setEditingAgent(agent);
    form.setFieldsValue({
      name: agent.name,
      description: agent.description,
      avatar: agent.avatar,
    });
    setIsEditModalVisible(true);
  };

  const handleDeleteAgent = (id: number) => {
    deleteAgent(id);
    message.success('智能体删除成功');
  };

  const handleAddSubmit = (values: any) => {
    addAgent({
      name: values.name,
      description: values.description,
      avatar: values.avatar || '🤖',
    });
    setIsAddModalVisible(false);
    message.success('智能体创建成功');
  };

  const handleEditSubmit = (values: any) => {
    updateAgent(editingAgent.id, {
      name: values.name,
      description: values.description,
      avatar: values.avatar || editingAgent.avatar,
    });
    setIsEditModalVisible(false);
    message.success('智能体更新成功');
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>我的智能体</h1>
        <Button type="primary" icon={<PlusOutlined />} className={styles.addButton} onClick={handleAddAgent}>
          新建智能体
        </Button>
      </div>

      <div className={styles.agentsList}>
        {agents.length > 0 ? (
          <List
            grid={{ gutter: 16, column: 1 }}
            dataSource={agents}
            renderItem={(agent) => (
              <List.Item>
                <Card className={styles.agentCard}>
                  <div className={styles.agentContent}>
                    <div className={styles.agentInfo}>
                      <Avatar size={64} className={styles.agentAvatar}>{agent.avatar}</Avatar>
                      <div className={styles.agentDetails}>
                        <h3 className={styles.agentName}>{agent.name}</h3>
                        <p className={styles.agentDescription}>{agent.description}</p>
                        <div className={styles.agentMeta}>
                          <span className={styles.agentTime}>创建于: {new Date(agent.createdAt).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className={styles.agentActions}>
                      <Button type="text" icon={<EditOutlined />} className={styles.actionButton} onClick={() => handleEditAgent(agent)}>
                        编辑
                      </Button>
                      <Button type="text" icon={<DeleteOutlined />} danger className={styles.actionButton} onClick={() => handleDeleteAgent(agent.id)}>
                        删除
                      </Button>
                      <Button type="text" icon={<MoreOutlined />} className={styles.actionButton}>
                        更多
                      </Button>
                    </div>
                  </div>
                </Card>
              </List.Item>
            )}
          />
        ) : (
          <Empty 
            description="您还没有创建智能体" 
            className={styles.empty}
          >
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAddAgent}>
              新建智能体
            </Button>
          </Empty>
        )}
      </div>

      {/* 新建智能体模态框 */}
      <Modal
        title="新建智能体"
        open={isAddModalVisible}
        onCancel={() => setIsAddModalVisible(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleAddSubmit}>
          <Form.Item name="name" label="智能体名称" rules={[{ required: true, message: '请输入智能体名称' }]}>
            <Input placeholder="请输入智能体名称" />
          </Form.Item>
          <Form.Item name="description" label="智能体描述" rules={[{ required: true, message: '请输入智能体描述' }]}>
            <TextArea placeholder="请输入智能体描述" rows={4} />
          </Form.Item>
          <Form.Item name="avatar" label="智能体头像" initialValue="🤖">
            <Input placeholder="请输入智能体头像，例如：🤖" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>
              确定
            </Button>
            <Button onClick={() => setIsAddModalVisible(false)}>
              取消
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      {/* 编辑智能体模态框 */}
      <Modal
        title="编辑智能体"
        open={isEditModalVisible}
        onCancel={() => setIsEditModalVisible(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleEditSubmit}>
          <Form.Item name="name" label="智能体名称" rules={[{ required: true, message: '请输入智能体名称' }]}>
            <Input placeholder="请输入智能体名称" />
          </Form.Item>
          <Form.Item name="description" label="智能体描述" rules={[{ required: true, message: '请输入智能体描述' }]}>
            <TextArea placeholder="请输入智能体描述" rows={4} />
          </Form.Item>
          <Form.Item name="avatar" label="智能体头像">
            <Input placeholder="请输入智能体头像，例如：🤖" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>
              确定
            </Button>
            <Button onClick={() => setIsEditModalVisible(false)}>
              取消
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}


