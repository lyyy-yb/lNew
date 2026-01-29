import { useState } from 'react';
import { Button, Card, List, Empty, Modal, Input, Form, message, Upload } from 'antd';
import { PlusOutlined, FileTextOutlined, FolderOutlined, DeleteOutlined, EditOutlined, UploadOutlined } from '@ant-design/icons';
import { useKnowledgeStore } from '@/store/knowledgeStore';
import styles from './knowledge.less';

const { TextArea } = Input;

export default function KnowledgeBasePage() {
  const { knowledgeItems, addKnowledgeItem, updateKnowledgeItem, deleteKnowledgeItem } = useKnowledgeStore();
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState({ id: 0, title: '', type: '文档', size: '1.0MB', content: '' });
  const [form] = Form.useForm();

  const handleAddKnowledgeItem = () => {
    form.resetFields();
    setIsAddModalVisible(true);
  };

  const handleEditKnowledgeItem = (item: any) => {
    setEditingItem(item);
    form.setFieldsValue({
      title: item.title,
      type: item.type,
      size: item.size,
      content: item.content,
    });
    setIsEditModalVisible(true);
  };

  const handleDeleteKnowledgeItem = (id: number) => {
    deleteKnowledgeItem(id);
    message.success('文档删除成功');
  };

  const handleAddSubmit = (values: any) => {
    addKnowledgeItem({
      title: values.title,
      type: values.type || '文档',
      size: values.size || '1.0MB',
      content: values.content,
    });
    setIsAddModalVisible(false);
    message.success('文档上传成功');
  };

  const handleEditSubmit = (values: any) => {
    updateKnowledgeItem(editingItem.id, {
      title: values.title,
      type: values.type || '文档',
      size: values.size || '1.0MB',
      content: values.content,
    });
    setIsEditModalVisible(false);
    message.success('文档更新成功');
  };

  const uploadProps = {
    name: 'file',
    multiple: false,
    action: 'https://run.mocky.io/v3/435e224c-44fb-4773-9faf-380c5e6a2188',
    onChange(info: any) {
      const { status } = info.file;
      if (status === 'done') {
        message.success(`${info.file.name} 文件上传成功`);
      } else if (status === 'error') {
        message.error(`${info.file.name} 文件上传失败`);
      }
    },
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>知识库</h1>
        <Button type="primary" icon={<PlusOutlined />} className={styles.addButton} onClick={handleAddKnowledgeItem}>
          上传文档
        </Button>
      </div>

      <div className={styles.knowledgeList}>
        {knowledgeItems.length > 0 ? (
          <List
            grid={{ gutter: 16, column: 1 }}
            dataSource={knowledgeItems}
            renderItem={(item) => (
              <List.Item>
                <Card className={styles.knowledgeCard}>
                  <div className={styles.knowledgeContent}>
                    <div className={styles.knowledgeInfo}>
                      <FileTextOutlined className={styles.knowledgeIcon} />
                      <div className={styles.knowledgeDetails}>
                        <h3 className={styles.knowledgeTitle}>{item.title}</h3>
                        <div className={styles.knowledgeMeta}>
                          <span className={styles.knowledgeType}>{item.type}</span>
                          <span className={styles.knowledgeSize}>{item.size}</span>
                          <span className={styles.knowledgeUpdated}>更新于: {item.updated}</span>
                        </div>
                      </div>
                    </div>
                    <div className={styles.knowledgeActions}>
                      <Button type="text" icon={<EditOutlined />} className={styles.actionButton} onClick={() => handleEditKnowledgeItem(item)}>
                        编辑
                      </Button>
                      <Button type="text" icon={<DeleteOutlined />} danger className={styles.actionButton} onClick={() => handleDeleteKnowledgeItem(item.id)}>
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
            description="知识库为空" 
            className={styles.empty}
          >
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAddKnowledgeItem}>
              上传文档
            </Button>
          </Empty>
        )}
      </div>

      {/* 上传文档模态框 */}
      <Modal
        title="上传文档"
        open={isAddModalVisible}
        onCancel={() => setIsAddModalVisible(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleAddSubmit}>
          <Form.Item name="title" label="文档标题" rules={[{ required: true, message: '请输入文档标题' }]}>
            <Input placeholder="请输入文档标题" />
          </Form.Item>
          <Form.Item name="type" label="文档类型" initialValue="文档">
            <Input placeholder="请输入文档类型" />
          </Form.Item>
          <Form.Item name="size" label="文档大小" initialValue="1.0MB">
            <Input placeholder="请输入文档大小" />
          </Form.Item>
          <Form.Item name="content" label="文档内容">
            <TextArea placeholder="请输入文档内容" rows={4} />
          </Form.Item>
          <Form.Item>
            <Upload {...uploadProps} className={styles.upload}>
              <Button icon={<UploadOutlined />}>点击上传</Button>
            </Upload>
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

      {/* 编辑文档模态框 */}
      <Modal
        title="编辑文档"
        open={isEditModalVisible}
        onCancel={() => setIsEditModalVisible(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleEditSubmit}>
          <Form.Item name="title" label="文档标题" rules={[{ required: true, message: '请输入文档标题' }]}>
            <Input placeholder="请输入文档标题" />
          </Form.Item>
          <Form.Item name="type" label="文档类型">
            <Input placeholder="请输入文档类型" />
          </Form.Item>
          <Form.Item name="size" label="文档大小">
            <Input placeholder="请输入文档大小" />
          </Form.Item>
          <Form.Item name="content" label="文档内容">
            <TextArea placeholder="请输入文档内容" rows={4} />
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
