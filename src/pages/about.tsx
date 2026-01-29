import { Card, Typography, Divider } from 'antd';
import { InfoCircleOutlined, GithubOutlined, MailOutlined, PhoneOutlined, HomeOutlined } from '@ant-design/icons';
import styles from './about.less';

const { Title, Paragraph, Text } = Typography;

export default function AboutPage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>关于我们</h1>
      </div>

      <Card className={styles.aboutCard}>
        <div className={styles.aboutContent}>
          <div className={styles.companyInfo}>
            <Title level={3} className={styles.sectionTitle}>
              <InfoCircleOutlined className={styles.sectionIcon} />
              智能体助手
            </Title>
            <Paragraph className={styles.companyDesc}>
              智能体助手是一个一站式智能体制作和管理平台，旨在帮助用户快速创建、配置和使用各种类型的智能体，提升工作效率和创造力。
            </Paragraph>
            <Paragraph className={styles.companyDesc}>
              我们致力于提供简单易用、功能强大的智能体工具，让每个人都能享受到人工智能带来的便利和价值。
            </Paragraph>
          </div>

          <Divider className={styles.divider} />

          <div className={styles.contactInfo}>
            <Title level={3} className={styles.sectionTitle}>联系我们</Title>
            <div className={styles.contactItems}>
              <div className={styles.contactItem}>
                <MailOutlined className={styles.contactIcon} />
                <Text className={styles.contactText}>contact@aiagent.com</Text>
              </div>
              <div className={styles.contactItem}>
                <PhoneOutlined className={styles.contactIcon} />
                <Text className={styles.contactText}>400-123-4567</Text>
              </div>
              <div className={styles.contactItem}>
                <HomeOutlined className={styles.contactIcon} />
                <Text className={styles.contactText}>北京市海淀区中关村科技园区</Text>
              </div>
              <div className={styles.contactItem}>
                <GithubOutlined className={styles.contactIcon} />
                <Text className={styles.contactText}>github.com/aiagent</Text>
              </div>
            </div>
          </div>

          <Divider className={styles.divider} />

          <div className={styles.versionInfo}>
            <Title level={3} className={styles.sectionTitle}>版本信息</Title>
            <Paragraph className={styles.versionDesc}>
              当前版本：v1.0.0
            </Paragraph>
            <Paragraph className={styles.versionDesc}>
              最后更新：2026年1月29日
            </Paragraph>
          </div>
        </div>
      </Card>
    </div>
  );
}
