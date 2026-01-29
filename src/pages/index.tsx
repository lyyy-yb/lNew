import { Button, Card, Row, Col, Typography } from 'antd';
import { PlusOutlined, AppstoreOutlined, BookOutlined, FileTextOutlined, ReadOutlined } from '@ant-design/icons';
import { Link } from 'umi';
import styles from './index.less';

const { Title, Paragraph } = Typography;

export default function HomePage() {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <Title level={2} className={styles.heroTitle}>欢迎使用智能体助手</Title>
        <Paragraph className={styles.heroDesc}>
          一站式制作、管理和使用智能体，提升您的工作效率和创造力
        </Paragraph>
        <Button type="primary" size="large" icon={<PlusOutlined />} className={styles.heroButton}>
          立即创建智能体
        </Button>
      </div>

      <div className={styles.features}>
        <Row gutter={[24, 24]}>
          <Col xs={24} sm={12} md={8}>
            <Card className={styles.featureCard}>
              <div className={styles.featureIcon}>🤖</div>
              <Title level={4} className={styles.featureTitle}>智能体制作</Title>
              <Paragraph className={styles.featureDesc}>
                可视化界面，轻松创建和配置智能体，支持多种模型选择
              </Paragraph>
              <Link to="/create">
                <Button type="link" icon={<AppstoreOutlined />}>开始制作</Button>
              </Link>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Card className={styles.featureCard}>
              <div className={styles.featureIcon}>📚</div>
              <Title level={4} className={styles.featureTitle}>知识库管理</Title>
              <Paragraph className={styles.featureDesc}>
                构建和管理智能体的知识体系，提升智能体的回答质量
              </Paragraph>
              <Link to="/knowledge">
                <Button type="link" icon={<BookOutlined />}>管理知识库</Button>
              </Link>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Card className={styles.featureCard}>
              <div className={styles.featureIcon}>✍️</div>
              <Title level={4} className={styles.featureTitle}>AI写作</Title>
              <Paragraph className={styles.featureDesc}>
                利用智能体进行内容创作，提升写作效率和质量
              </Paragraph>
              <Link to="/writing">
                <Button type="link" icon={<FileTextOutlined />}>开始写作</Button>
              </Link>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}
