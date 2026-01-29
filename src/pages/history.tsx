import { useState } from 'react';
import { Button, Card, List, Empty, Avatar, Modal, Input, message } from 'antd';
import { DeleteOutlined, MessageOutlined, ClockCircleOutlined, SendOutlined } from '@ant-design/icons';
import { useConversationStore } from '@/store/conversationStore';
import styles from './history.less';

const { TextArea } = Input;

export default function HistoryPage() {
  const { conversations, deleteConversation, clearConversations, addMessage } = useConversationStore();
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
  const [selectedConversation, setSelectedConversation] = useState<any>(null);
  const [messageInput, setMessageInput] = useState('');

  const handleContinueConversation = (conversation: any) => {
    setSelectedConversation(conversation);
    setMessageInput('');
    setIsDetailModalVisible(true);
  };

  const handleDeleteConversation = (id: number) => {
    deleteConversation(id);
    message.success('对话删除成功');
  };

  const handleClearConversations = () => {
    clearConversations();
    message.success('对话历史已清空');
  };

  const handleSendMessage = () => {
    if (!messageInput.trim()) {
      return;
    }

    if (selectedConversation) {
      // 添加用户消息
      addMessage(selectedConversation.id, {
        content: messageInput,
        role: 'user' as const,
      });

      // 模拟助手回复
      setTimeout(() => {
        addMessage(selectedConversation.id, {
          content: '这是一条模拟的助手回复，根据您的问题生成。',
          role: 'assistant' as const,
        });
      }, 1000);

      setMessageInput('');
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>最近对话</h1>
        <Button type="text" danger icon={<DeleteOutlined />} className={styles.clearButton} onClick={handleClearConversations}>
          清空历史
        </Button>
      </div>

      <div className={styles.historyList}>
        {conversations.length > 0 ? (
          <List
            grid={{ gutter: 16, column: 1 }}
            dataSource={conversations}
            renderItem={(conversation) => (
              <List.Item>
                <Card className={styles.conversationCard}>
                  <div className={styles.conversationContent}>
                    <div className={styles.conversationInfo}>
                      <Avatar size={48} className={styles.conversationAvatar}>{conversation.avatar}</Avatar>
                      <div className={styles.conversationDetails}>
                        <h3 className={styles.conversationTitle}>{conversation.title}</h3>
                        <p className={styles.conversationText}>{conversation.content}</p>
                        <div className={styles.conversationMeta}>
                          <ClockCircleOutlined className={styles.timeIcon} />
                          <span className={styles.conversationTime}>{conversation.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className={styles.conversationActions}>
                      <Button 
                        type="primary" 
                        className={styles.continueButton}
                        onClick={() => handleContinueConversation(conversation)}
                      >
                        继续对话
                      </Button>
                      <Button 
                        type="text" 
                        danger 
                        icon={<DeleteOutlined />} 
                        className={styles.deleteButton}
                        onClick={() => handleDeleteConversation(conversation.id)}
                      >
                        删除
                      </Button>
                    </div>
                  </div>
                </Card>
              </List.Item>
            )}
          />
        ) : (
          <Empty 
            description="暂无对话历史" 
            className={styles.empty}
          >
            <Button type="primary" icon={<MessageOutlined />}>
              开始新对话
            </Button>
          </Empty>
        )}
      </div>

      {/* 对话详情模态框 */}
      <Modal
        title={selectedConversation?.title || '对话详情'}
        open={isDetailModalVisible}
        onCancel={() => setIsDetailModalVisible(false)}
        footer={null}
        width={800}
      >
        <div className={styles.conversationMessages}>
          {selectedConversation?.messages.map((message: any) => (
            <div key={message.id} className={`${styles.message} ${message.role === 'user' ? styles.userMessage : styles.assistantMessage}`}>
              <div className={styles.messageContent}>
                <div className={styles.messageRole}>{message.role === 'user' ? '我' : '助手'}</div>
                <div className={styles.messageText}>{message.content}</div>
                <div className={styles.messageTime}>{new Date(message.timestamp).toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.messageInputContainer}>
          <TextArea 
            placeholder="输入消息..." 
            className={styles.messageInput}
            rows={2}
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onPressEnter={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
          />
          <Button 
            type="primary" 
            icon={<SendOutlined />} 
            className={styles.sendButton}
            onClick={handleSendMessage}
          >
            发送
          </Button>
        </div>
      </Modal>
    </div>
  );
}
