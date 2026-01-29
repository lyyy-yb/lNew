import { Link, Outlet } from 'umi';
import { Layout as AntLayout, Menu, Button, Badge, ConfigProvider } from 'antd';
import { SunOutlined, MoonOutlined, MessageOutlined, UserOutlined, PlusOutlined, AppstoreOutlined, BookOutlined, FileTextOutlined, ReadOutlined, HistoryOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { useThemeStore } from '@/store/themeStore';
import styles from './index.less';

const { Header, Sider, Content } = AntLayout;

export default function Layout() {
  const { isDark, toggleTheme } = useThemeStore();

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#722ed1',
          colorBgLayout: isDark ? '#000' : '#fff',
          colorBgContainer: isDark ? '#141414' : '#fff',
          colorText: isDark ? '#fff' : '#333',
          colorTextSecondary: isDark ? '#b3b3b3' : '#666',
          colorBorder: isDark ? '#262626' : '#e8e8e8',
        },
        algorithm: isDark ? ConfigProvider.darkAlgorithm : ConfigProvider.defaultAlgorithm,
      }}
    >
      <AntLayout style={{ minHeight: '100vh' }} className={`${styles.layout} ${isDark ? styles.dark : ''}`}>
        <Sider className={styles.sider} width={200}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>🤖</div>
            <div className={styles.logoText}>智能体助手</div>
            <div className={styles.logoSubtext}>AI AGENT</div>
          </div>
          <Menu
            mode="inline"
            defaultSelectedKeys={['create']}
            style={{ height: '100%', borderRight: 0 }}
            className={styles.menu}
          >
            <Menu.Item key="new" icon={<PlusOutlined />} className={styles.menuItem}>
              <Button type="primary" block className={styles.newButton}>
                + 新对话
              </Button>
            </Menu.Item>
            <Menu.Item key="create" icon={<AppstoreOutlined />} className={styles.menuItem}>
              制作智能体
            </Menu.Item>
            <Menu.Item key="my" icon={<UserOutlined />} className={styles.menuItem}>
              我的智能体
            </Menu.Item>
            <Menu.Item key="all" icon={<AppstoreOutlined />} className={styles.menuItem}>
              全部智能体
            </Menu.Item>
            <Menu.Item key="knowledge" icon={<BookOutlined />} className={styles.menuItem}>
              知识库
            </Menu.Item>
            <Menu.Item key="writing" icon={<FileTextOutlined />} className={styles.menuItem}>
              AI写作
            </Menu.Item>
            <Menu.Item key="reading" icon={<ReadOutlined />} className={styles.menuItem}>
              AI阅读
            </Menu.Item>
            <Menu.Item key="history" icon={<HistoryOutlined />} className={styles.menuItem}>
              最近对话
            </Menu.Item>
            <Menu.Item key="about" icon={<InfoCircleOutlined />} className={styles.menuItem}>
              关于我们
            </Menu.Item>
          </Menu>
        </Sider>
        <AntLayout className={styles.mainLayout}>
          <Header className={styles.header}>
            <div className={styles.headerRight}>
              <Button type="text" className={styles.themeToggle} onClick={toggleTheme}>
                {isDark ? <SunOutlined /> : <MoonOutlined />}
              </Button>
              <Button type="text" className={styles.contactButton}>
                <MessageOutlined /> 联系客服
              </Button>
              <Button type="primary" className={styles.loginButton}>
                登录
              </Button>
            </div>
          </Header>
          <Content className={styles.content}>
            <Outlet />
          </Content>
        </AntLayout>
      </AntLayout>
    </ConfigProvider>
  );
}
