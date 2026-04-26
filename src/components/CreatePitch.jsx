import React, { useState } from 'react';
import { 
  Form, 
  Input, 
  Button, 
  Card, 
  Typography, 
  message, 
  Space, 
  Select,
  Row,
  Col,
  Spin,
  Alert
} from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { generatePitch } from '../services/geminiService';
import { savePitch } from '../services/pitchService';
import { 
  RocketOutlined, 
  BulbOutlined,
  SendOutlined 
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;
const { Option } = Select;

const CreatePitch = () => {
  const [loading, setLoading] = useState(false);
  const [generatedPitch, setGeneratedPitch] = useState(null);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const pitchData = await generatePitch(values.idea, values.tone);
      
      // Add original form data
      const fullPitchData = {
        ...pitchData,
        originalIdea: values.idea,
        industry: values.industry,
        tone: values.tone
      };

      setGeneratedPitch(fullPitchData);
      message.success('Pitch generated successfully!');
    } catch (error) {
      console.error('Error generating pitch:', error);
      message.error('Failed to generate pitch. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSavePitch = async () => {
    if (!generatedPitch) return;

    try {
      const pitchId = await savePitch(currentUser.uid, generatedPitch);
      message.success('Pitch saved successfully!');
      navigate(`/pitch/${pitchId}`);
    } catch (error) {
      console.error('Error saving pitch:', error);
      message.error('Failed to save pitch.');
    }
  };

  const handleRegenerate = () => {
    setGeneratedPitch(null);
  };

  return (
    <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '32px', textAlign: 'center' }}>
        <RocketOutlined style={{ fontSize: '48px', color: '#1890ff', marginBottom: '16px' }} />
        <Title level={2}>Create Your Startup Pitch</Title>
        <Paragraph style={{ fontSize: '16px', color: '#666' }}>
          Describe your startup idea and let AI generate a professional pitch for you
        </Paragraph>
      </div>

      {!generatedPitch ? (
        <Card>
          <Form
            name="createPitch"
            onFinish={onFinish}
            layout="vertical"
            size="large"
          >
            <Form.Item
              name="idea"
              label="Your Startup Idea"
              rules={[
                { required: true, message: 'Please describe your startup idea!' },
                { min: 20, message: 'Please provide at least 20 characters for better results!' }
              ]}
            >
              <TextArea
                rows={4}
                placeholder="Describe your startup idea in detail. What problem does it solve? Who is your target audience? What makes it unique?"
                style={{ fontSize: '16px' }}
              />
            </Form.Item>

            <Row gutter={16}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="industry"
                  label="Industry"
                  rules={[{ required: true, message: 'Please select an industry!' }]}
                >
                  <Select placeholder="Select industry">
                    <Option value="technology">Technology</Option>
                    <Option value="healthcare">Healthcare</Option>
                    <Option value="finance">Finance</Option>
                    <Option value="education">Education</Option>
                    <Option value="ecommerce">E-commerce</Option>
                    <Option value="food">Food & Beverage</Option>
                    <Option value="transportation">Transportation</Option>
                    <Option value="entertainment">Entertainment</Option>
                    <Option value="realestate">Real Estate</Option>
                    <Option value="other">Other</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="tone"
                  label="Pitch Tone"
                  rules={[{ required: true, message: 'Please select a tone!' }]}
                >
                  <Select placeholder="Select tone">
                    <Option value="professional">Professional</Option>
                    <Option value="casual">Casual</Option>
                    <Option value="enthusiastic">Enthusiastic</Option>
                    <Option value="technical">Technical</Option>
                    <Option value="creative">Creative</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            <Form.Item>
              <Button 
                type="primary" 
                htmlType="submit" 
                loading={loading}
                size="large"
                block
                icon={<SendOutlined />}
              >
                {loading ? 'Generating Pitch...' : 'Generate Pitch'}
              </Button>
            </Form.Item>
          </Form>
        </Card>
      ) : (
        <Card>
          <div style={{ marginBottom: '24px' }}>
            <Title level={3} style={{ color: '#1890ff' }}>
              <BulbOutlined style={{ marginRight: '8px' }} />
              Generated Pitch
            </Title>
            <Alert
              message="Pitch generated successfully!"
              description="Review your pitch below and save it to your dashboard."
              type="success"
              showIcon
              style={{ marginBottom: '16px' }}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <Title level={4}>Startup Name</Title>
            <Text style={{ fontSize: '18px', fontWeight: 'bold', color: '#1890ff' }}>
              {generatedPitch.startupName}
            </Text>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <Title level={4}>Tagline</Title>
            <Text style={{ fontSize: '16px', fontStyle: 'italic' }}>
              "{generatedPitch.tagline}"
            </Text>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <Title level={4}>Elevator Pitch</Title>
            <Paragraph style={{ fontSize: '16px' }}>
              {generatedPitch.elevatorPitch}
            </Paragraph>
          </div>

          <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
              <div style={{ marginBottom: '16px' }}>
                <Title level={5}>Problem Statement</Title>
                <Paragraph>{generatedPitch.problemStatement}</Paragraph>
              </div>
            </Col>
            <Col xs={24} md={12}>
              <div style={{ marginBottom: '16px' }}>
                <Title level={5}>Solution</Title>
                <Paragraph>{generatedPitch.solutionStatement}</Paragraph>
              </div>
            </Col>
          </Row>

          <div style={{ marginBottom: '24px' }}>
            <Title level={5}>Target Audience</Title>
            <Paragraph>{generatedPitch.targetAudience}</Paragraph>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <Title level={5}>Unique Value Proposition</Title>
            <Paragraph>{generatedPitch.uniqueValueProposition}</Paragraph>
          </div>

          <Space size="large">
            <Button 
              type="primary" 
              size="large"
              onClick={handleSavePitch}
              icon={<RocketOutlined />}
            >
              Save Pitch
            </Button>
            <Button 
              size="large"
              onClick={handleRegenerate}
            >
              Regenerate
            </Button>
          </Space>
        </Card>
      )}

      {loading && (
        <div style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: 0, 
          background: 'rgba(255,255,255,0.8)', 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          zIndex: 1000
        }}>
          <Card style={{ textAlign: 'center', padding: '24px' }}>
            <Spin size="large" />
            <div style={{ marginTop: '16px' }}>
              <Text>AI is generating your pitch...</Text>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default CreatePitch;
