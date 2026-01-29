import { useState } from 'react';
import { Button, Radio, Tabs, Input, Card, Select, Space, Tag } from 'antd';
import { FileTextOutlined, CodeOutlined, SaveOutlined, DeleteOutlined, RefreshOutlined, SendOutlined } from '@ant-design/icons';
import styles from './create.less';

const { TextArea } = Input;
const { Option } = Select;
const { TabPane } = Tabs;

export default function CreateAgentPage() {
  const [activeTab, setActiveTab] = useState('chat');
  const [selectedModel, setSelectedModel] = useState('gemini');

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>一站式制作智能体</h1>
        <div className={styles.modelSelector}>
          <Radio.Group value={selectedModel} onChange={(e) => setSelectedModel(e.target.value)} className={styles.modelGroup}>
            <Radio.Button value="gemini" className={styles.modelButton}>Gemini</Radio.Button>
            <Radio.Button value="deepseek" className={styles.modelButton}>DeepSeek</Radio.Button>
            <Radio.Button value="v3" className={styles.modelButton}>V3.2</Radio.Button>
            <Radio.Button value="claude" className={styles.modelButton}>Claude</Radio.Button>
            <Radio.Button value="chat" className={styles.modelButton}>Chat</Radio.Button>
            <Radio.Button value="grok" className={styles.modelButton}>Grok</Radio.Button>
            <Button type="text" className={styles.moreButton}>更多</Button>
          </Radio.Group>
        </div>
      </div>

      <div className={styles.chatArea}>
        <Card className={styles.chatCard}>
          <TextArea 
            placeholder="来说点什么吧..." 
            className={styles.chatInput}
            rows={4}
          />
          <div className={styles.chatActions}>
            <Space>
              <Button type="text" icon={<FileTextOutlined />}>文档编辑器</Button>
              <Button type="text" icon={<CodeOutlined />}>工作流</Button>
            </Space>
            <Button type="primary" icon={<SendOutlined />} className={styles.sendButton}>
              发送
            </Button>
          </div>
        </Card>

        <div className={styles.workflowArea}>
          <Card title="工作流编辑器" className={styles.workflowCard}>
            <div className={styles.workflowContent}>
              <div className={styles.workflowNodes}>
                <div className={styles.node}>
                  <div className={styles.nodeIcon}>⚙️</div>
                  <div className={styles.nodeLabel}>参数校验 (Valid)</div>
                </div>
                <div className={styles.node}>
                  <div className={styles.nodeIcon}>🚪</div>
                  <div className={styles.nodeLabel}>API网关 (Gateway)</div>
                </div>
                <div className={styles.node}>
                  <div className={styles.nodeIcon}>💾</div>
                  <div className={styles.nodeLabel}>用户表 (Users)</div>
                </div>
              </div>
              <div className={styles.workflowEdges}>
                {/* 连接线会通过CSS或JS动态生成 */}
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className={styles.toolbar}>
        <Space>
          <Button icon={<SaveOutlined />}>保存</Button>
          <Button icon={<DeleteOutlined />} danger>删除</Button>
          <Button icon={<RefreshOutlined />}>刷新</Button>
        </Space>
      </div>
    </div>
  );
}


