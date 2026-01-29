import { useState } from 'react';
import { Button, Card, Input, Select, Tabs, message, Spin } from 'antd';
import { FileTextOutlined, SaveOutlined, CopyOutlined, DownloadOutlined } from '@ant-design/icons';
import styles from './writing.less';

const { TextArea } = Input;
const { Option } = Select;
const { TabPane } = Tabs;

// Mock数据
const mockArticle = `# 人工智能的发展与未来

人工智能（AI）作为当今科技领域最热门的话题之一，其发展速度之快令人惊叹。从最初的规则系统到如今的深度学习，AI已经在各个领域展现出巨大的潜力。

## 发展历程

人工智能的发展可以追溯到20世纪50年代。1956年，达特茅斯会议的召开标志着人工智能正式成为一个研究领域。在随后的几十年里，AI经历了几次起伏，从早期的乐观到后来的低谷，再到如今的繁荣。

## 技术突破

近年来，深度学习技术的突破使得AI在图像识别、自然语言处理等领域取得了重大进展。AlphaGo战胜围棋世界冠军、GPT系列模型的出现，都展示了AI的强大能力。

## 应用场景

AI已经广泛应用于医疗、金融、教育、交通等多个领域。在医疗领域，AI可以辅助诊断疾病；在金融领域，AI可以进行风险评估；在教育领域，AI可以提供个性化学习方案。

## 挑战与展望

尽管AI取得了显著成就，但仍然面临着许多挑战，如数据隐私、算法偏见、伦理问题等。未来，AI的发展需要在技术创新与社会责任之间找到平衡，确保AI能够造福人类。

总之，人工智能的发展前景广阔，我们有理由相信，在不久的将来，AI将为人类社会带来更多惊喜和便利。`;

const mockEmail = `尊敬的客户：

您好！

感谢您一直以来对我们公司的支持与信任。我们很高兴地通知您，我们的新产品将于下月正式上市，这款产品采用了最新的人工智能技术，能够为您的工作和生活带来更多便利。

为了回馈老客户，我们特别推出了预售活动，您可以在本月底前预订，享受8折优惠。同时，我们还为预订客户准备了精美礼品一份。

如果您对新产品有任何疑问，欢迎随时联系我们的客服团队，我们将竭诚为您服务。

期待您的回复与支持！

此致
敬礼

[您的公司名称]
[日期]`;

const mockReport = `# 市场分析报告

## 1. 市场概况

根据最新数据，全球人工智能市场规模在2025年预计将达到1394亿美元，年复合增长率（CAGR）超过40%。这一增长主要得益于企业对AI技术的需求不断增加，以及AI技术在各个行业的广泛应用。

## 2. 行业趋势

### 2.1 技术趋势
- 深度学习技术持续发展，模型规模和性能不断提升
- 边缘计算与AI的结合，使得AI应用更加普及
- 联邦学习等隐私计算技术的兴起，解决数据隐私问题

### 2.2 应用趋势
- 医疗健康领域：AI辅助诊断、药物研发
- 金融领域：智能风控、智能投顾
- 制造业：智能工厂、 predictive maintenance

## 3. 竞争格局

### 3.1 主要参与者
- 科技巨头：Google、Microsoft、Amazon、Apple、Facebook
- 专业AI公司：OpenAI、DeepMind、商汤科技、旷视科技
- 传统行业公司：通过并购或内部研发进入AI领域

### 3.2 竞争策略
- 技术创新：持续投入研发，保持技术领先
- 生态构建：构建AI生态系统，提供一站式解决方案
- 行业深耕：专注于特定行业，提供垂直领域的AI解决方案

## 4. 挑战与机遇

### 4.1 挑战
- 技术挑战：模型解释性、鲁棒性
- 伦理挑战：算法偏见、隐私保护
- 监管挑战：全球AI监管框架的建立

### 4.2 机遇
- 数字化转型：企业数字化转型为AI提供广阔市场
- 技术融合：AI与5G、物联网等技术的融合
- 新兴市场：发展中国家AI市场的快速增长

## 5. 结论与建议

人工智能市场前景广阔，但竞争也日益激烈。企业要在这个市场中取得成功，需要：

1. 明确自身定位，选择适合的技术路线和应用领域
2. 加强技术研发，保持核心竞争力
3. 重视数据安全和伦理问题，建立负责任的AI发展理念
4. 加强合作，构建生态系统

通过以上策略，企业可以在人工智能市场中把握机遇，实现可持续发展。`;

export default function WritingPage() {
  const [prompt, setPrompt] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('article');

  const handleGenerate = () => {
    if (!prompt.trim()) {
      message.error('请输入写作提示');
      return;
    }

    setLoading(true);

    // 模拟生成过程
    setTimeout(() => {
      let generatedContent = '';
      switch (activeTab) {
        case 'article':
          generatedContent = mockArticle;
          break;
        case 'email':
          generatedContent = mockEmail;
          break;
        case 'report':
          generatedContent = mockReport;
          break;
        default:
          generatedContent = mockArticle;
      }
      setOutput(generatedContent);
      setLoading(false);
      message.success('内容生成成功');
    }, 1500);
  };

  const handleTabChange = (key: string) => {
    setActiveTab(key);
    setOutput('');
    setPrompt('');
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>AI写作</h1>
        <div className={styles.toolbar}>
          <Button type="text" icon={<SaveOutlined />}>
            保存
          </Button>
          <Button type="text" icon={<CopyOutlined />}>
            复制
          </Button>
          <Button type="text" icon={<DownloadOutlined />}>
            下载
          </Button>
        </div>
      </div>

      <Tabs defaultActiveKey="article" className={styles.tabs} onChange={handleTabChange}>
        <TabPane tab="文章" key="article">
          <Card className={styles.writingCard}>
            <div className={styles.inputSection}>
              <h3 className={styles.sectionTitle}>写作提示</h3>
              <TextArea 
                placeholder="请输入写作提示，例如：写一篇关于人工智能发展的文章..." 
                className={styles.promptInput}
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <div className={styles.inputActions}>
                <Select defaultValue="article" className={styles.styleSelect}>
                  <Option value="article">文章</Option>
                  <Option value="email">邮件</Option>
                  <Option value="report">报告</Option>
                  <Option value="story">故事</Option>
                  <Option value="poem">诗歌</Option>
                </Select>
                <Button 
                  type="primary" 
                  className={styles.generateButton}
                  onClick={handleGenerate}
                  loading={loading}
                >
                  生成
                </Button>
              </div>
            </div>

            <div className={styles.outputSection}>
              <h3 className={styles.sectionTitle}>生成内容</h3>
              <TextArea 
                placeholder="生成的内容将显示在这里..." 
                className={styles.outputText}
                rows={10}
                readOnly
                value={output}
              />
            </div>
          </Card>
        </TabPane>

        <TabPane tab="邮件" key="email">
          <Card className={styles.writingCard}>
            <div className={styles.inputSection}>
              <h3 className={styles.sectionTitle}>邮件提示</h3>
              <TextArea 
                placeholder="请输入邮件提示，例如：写一封商务邮件给客户..." 
                className={styles.promptInput}
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <div className={styles.inputActions}>
                <Select defaultValue="formal" className={styles.styleSelect}>
                  <Option value="formal">正式</Option>
                  <Option value="casual"> casual</Option>
                  <Option value="professional">专业</Option>
                </Select>
                <Button 
                  type="primary" 
                  className={styles.generateButton}
                  onClick={handleGenerate}
                  loading={loading}
                >
                  生成
                </Button>
              </div>
            </div>

            <div className={styles.outputSection}>
              <h3 className={styles.sectionTitle}>生成内容</h3>
              <TextArea 
                placeholder="生成的内容将显示在这里..." 
                className={styles.outputText}
                rows={10}
                readOnly
                value={output}
              />
            </div>
          </Card>
        </TabPane>

        <TabPane tab="报告" key="report">
          <Card className={styles.writingCard}>
            <div className={styles.inputSection}>
              <h3 className={styles.sectionTitle}>报告提示</h3>
              <TextArea 
                placeholder="请输入报告提示，例如：写一份市场分析报告..." 
                className={styles.promptInput}
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <div className={styles.inputActions}>
                <Select defaultValue="market" className={styles.styleSelect}>
                  <Option value="market">市场分析</Option>
                  <Option value="research">研究报告</Option>
                  <Option value="financial">财务报告</Option>
                </Select>
                <Button 
                  type="primary" 
                  className={styles.generateButton}
                  onClick={handleGenerate}
                  loading={loading}
                >
                  生成
                </Button>
              </div>
            </div>

            <div className={styles.outputSection}>
              <h3 className={styles.sectionTitle}>生成内容</h3>
              <TextArea 
                placeholder="生成的内容将显示在这里..." 
                className={styles.outputText}
                rows={10}
                readOnly
                value={output}
              />
            </div>
          </Card>
        </TabPane>
      </Tabs>
    </div>
  );
}
