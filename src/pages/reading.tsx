import { useState } from 'react';
import { Button, Card, Input, Upload, message, Modal, Form } from 'antd';
import { FileTextOutlined, UploadOutlined, DownloadOutlined, CopyOutlined, MessageOutlined } from '@ant-design/icons';
import styles from './reading.less';

const { TextArea } = Input;
const { Dragger } = Upload;

// Mock数据
const mockAnalysis = `# 文档分析结果

## 文档类型
PDF文档

## 文档长度
15页

## 主要内容
本文档是关于人工智能在医疗领域应用的研究报告，主要探讨了AI技术在医疗诊断、药物研发、患者护理等方面的应用现状和未来发展趋势。

## 关键信息

### 1. AI在医疗诊断中的应用
- 深度学习技术在医学影像诊断中的准确率已达到甚至超过人类专家
- AI辅助诊断系统可以减少误诊率，提高诊断效率
- 主要应用包括：CT、MRI、X光等医学影像的分析

### 2. AI在药物研发中的应用
- AI可以加速药物发现过程，预测药物分子的活性和毒性
- 机器学习算法可以分析大量生物医学数据，发现新的药物靶点
- 案例：某公司使用AI技术在一年内完成了传统方法需要5年的药物研发工作

### 3. AI在患者护理中的应用
- 智能监护系统可以实时监测患者生命体征，预警潜在风险
- 聊天机器人可以提供基本的患者咨询和心理支持
- 个性化治疗方案推荐，基于患者的基因和病史数据

### 4. 挑战与机遇
- 挑战：数据隐私、算法偏见、监管审批
- 机遇：技术进步、成本降低、医疗资源优化
- 未来趋势：多模态AI系统、联邦学习、可解释AI

### 5. 结论
人工智能在医疗领域的应用前景广阔，有望显著改善医疗服务质量和效率，但需要在技术创新和伦理监管之间找到平衡。`;

const mockSummary = `# 文档摘要

本文档是关于人工智能在医疗领域应用的研究报告，主要内容包括：

1. **AI在医疗诊断中的应用**：深度学习技术在医学影像诊断中的准确率已达到甚至超过人类专家，可减少误诊率，提高诊断效率。

2. **AI在药物研发中的应用**：AI可以加速药物发现过程，预测药物分子的活性和毒性，分析大量生物医学数据，发现新的药物靶点。

3. **AI在患者护理中的应用**：智能监护系统可实时监测患者生命体征，预警潜在风险；聊天机器人可提供基本的患者咨询和心理支持；基于患者数据推荐个性化治疗方案。

4. **挑战与机遇**：挑战包括数据隐私、算法偏见、监管审批；机遇包括技术进步、成本降低、医疗资源优化；未来趋势包括多模态AI系统、联邦学习、可解释AI。

5. **结论**：人工智能在医疗领域的应用前景广阔，有望显著改善医疗服务质量和效率，但需要在技术创新和伦理监管之间找到平衡。`;

export default function ReadingPage() {
  const [fileList, setFileList] = useState<any[]>([]);
  const [analysisResult, setAnalysisResult] = useState('');
  const [summaryResult, setSummaryResult] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const [isQAModalVisible, setIsQAModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [qaResult, setQAResult] = useState('');

  const uploadProps = {
    name: 'file',
    multiple: false,
    action: 'https://run.mocky.io/v3/435e224c-44fb-4773-9faf-380c5e6a2188',
    fileList: fileList,
    onChange(info) {
      const { status } = info.file;
      if (status === 'done') {
        message.success(`${info.file.name} 文件上传成功`);
        setFileList([info.file]);
      } else if (status === 'error') {
        message.error(`${info.file.name} 文件上传失败`);
      }
    },
    onRemove: (file) => {
      setFileList([]);
      setAnalysisResult('');
      setSummaryResult('');
    },
  };

  const handleAnalyzeDocument = () => {
    if (fileList.length === 0) {
      message.error('请先上传文档');
      return;
    }

    setIsAnalyzing(true);

    // 模拟分析过程
    setTimeout(() => {
      setAnalysisResult(mockAnalysis);
      setIsAnalyzing(false);
      message.success('文档分析成功');
    }, 2000);
  };

  const handleGenerateSummary = () => {
    if (!analysisResult) {
      message.error('请先分析文档');
      return;
    }

    setIsGeneratingSummary(true);

    // 模拟生成摘要过程
    setTimeout(() => {
      setSummaryResult(mockSummary);
      setIsGeneratingSummary(false);
      message.success('摘要生成成功');
    }, 1500);
  };

  const handleQA = () => {
    if (!analysisResult) {
      message.error('请先分析文档');
      return;
    }

    setIsQAModalVisible(true);
  };

  const handleQASubmit = (values: any) => {
    // 模拟问答过程
    setTimeout(() => {
      setQAResult('根据文档内容，人工智能在医疗领域的应用主要包括医疗诊断、药物研发和患者护理三个方面。在医疗诊断中，AI可以提高诊断准确率，减少误诊率；在药物研发中，AI可以加速药物发现过程；在患者护理中，AI可以提供实时监测和个性化治疗方案。');
    }, 1000);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>AI阅读</h1>
        <div className={styles.toolbar}>
          <Button type="text" icon={<CopyOutlined />}>复制</Button>
          <Button type="text" icon={<DownloadOutlined />}>下载</Button>
        </div>
      </div>

      <div className={styles.readingContent}>
        <Card className={styles.uploadCard}>
          <h3 className={styles.sectionTitle}>上传文档</h3>
          <Dragger {...uploadProps} className={styles.dragger}>
            <p className={styles.draggerText}>点击或拖拽文件到此处上传</p>
            <p className={styles.draggerHint}>支持 PDF、Word、TXT 等格式</p>
          </Dragger>
          <div className={styles.uploadActions}>
            <Button 
              type="primary" 
              className={styles.analyzeButton}
              onClick={handleAnalyzeDocument}
              loading={isAnalyzing}
            >
              分析文档
            </Button>
          </div>
        </Card>

        <Card className={styles.resultCard}>
          <h3 className={styles.sectionTitle}>阅读结果</h3>
          <TextArea 
            placeholder="分析结果将显示在这里..." 
            className={styles.resultText}
            rows={10}
            readOnly
            value={analysisResult || summaryResult}
          />
          <div className={styles.resultActions}>
            <Button 
              type="primary" 
              className={styles.summaryButton}
              onClick={handleGenerateSummary}
              loading={isGeneratingSummary}
            >
              生成摘要
            </Button>
            <Button type="text" className={styles.qaButton} onClick={handleQA}>
              问答
            </Button>
          </div>
        </Card>
      </div>

      {/* 问答模态框 */}
      <Modal
        title="AI问答"
        open={isQAModalVisible}
        onCancel={() => setIsQAModalVisible(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleQASubmit}>
          <Form.Item name="question" label="问题" rules={[{ required: true, message: '请输入问题' }]}>
            <TextArea placeholder="请输入关于文档的问题，例如：人工智能在医疗领域的应用主要有哪些？" rows={4} />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>
              提问
            </Button>
            <Button onClick={() => setIsQAModalVisible(false)}>
              取消
            </Button>
          </Form.Item>
        </Form>
        {qaResult && (
          <div className={styles.qaResult}>
            <h4 className={styles.qaResultTitle}>回答：</h4>
            <TextArea 
              value={qaResult}
              rows={6}
              readOnly
              className={styles.qaResultText}
            />
          </div>
        )}
      </Modal>
    </div>
  );
}
