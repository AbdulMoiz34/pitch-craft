import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Typography, 
  Button, 
  Space, 
  Row, 
  Col, 
  Tag,
  Spin,
  message,
  Divider,
  Alert,
  Input
} from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getPitch, updatePitch } from '../services/pitchService';
import { 
  ArrowLeftOutlined, 
  EditOutlined, 
  SaveOutlined,
  RocketOutlined,
  CalendarOutlined,
  UserOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

const PitchResult = () => {
  const [pitch, setPitch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editedPitch, setEditedPitch] = useState(null);
  const { pitchId } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (pitchId) {
      fetchPitch();
    }
  }, [pitchId]);

  const fetchPitch = async () => {
    try {
      const pitchData = await getPitch(pitchId);
      setPitch(pitchData);
      setEditedPitch(pitchData);
    } catch (error) {
      console.error('Error fetching pitch:', error);
      message.error('Failed to load pitch');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      await updatePitch(pitchId, editedPitch);
      setPitch(editedPitch);
      setEditing(false);
      message.success('Pitch updated successfully!');
    } catch (error) {
      console.error('Error updating pitch:', error);
      message.error('Failed to update pitch');
    }
  };

  const handleEdit = () => {
    setEditing(true);
  };

  const handleCancel = () => {
    setEditedPitch(pitch);
    setEditing(false);
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown date';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '50vh' 
      }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!pitch) {
    return (
      <div style={{ padding: '24px', textAlign: 'center' }}>
        <Alert
          message="Pitch not found"
          description="The pitch you're looking for doesn't exist or has been deleted."
          type="error"
          showIcon
        />
        <Button 
          type="primary" 
          onClick={() => navigate('/')}
          style={{ marginTop: '16px' }}
        >
          Go to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <Button 
          icon={<ArrowLeftOutlined />} 
          onClick={() => navigate('/')}
          style={{ marginBottom: '16px' }}
        >
          Back to Dashboard
        </Button>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <Title level={2} style={{ margin: 0, color: '#1890ff' }}>
              <RocketOutlined style={{ marginRight: '12px' }} />
              {pitch.startupName}
            </Title>
            <Text type="secondary">
              <CalendarOutlined style={{ marginRight: '4px' }} />
              Created on {formatDate(pitch.createdAt)}
            </Text>
          </div>
          
          <Space>
            {editing ? (
              <>
                <Button 
                  type="primary" 
                  icon={<SaveOutlined />}
                  onClick={handleSave}
                >
                  Save Changes
                </Button>
                <Button onClick={handleCancel}>
                  Cancel
                </Button>
              </>
            ) : (
              <Button 
                icon={<EditOutlined />}
                onClick={handleEdit}
              >
                Edit Pitch
              </Button>
            )}
          </Space>
        </div>
      </div>

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={16}>
          <Card title="Pitch Overview" style={{ marginBottom: '24px' }}>
            <div style={{ marginBottom: '24px' }}>
              <Title level={4}>Tagline</Title>
              {editing ? (
                <TextArea
                  value={editedPitch.tagline}
                  onChange={(e) => setEditedPitch({...editedPitch, tagline: e.target.value})}
                  rows={2}
                />
              ) : (
                <Text style={{ fontSize: '18px', fontStyle: 'italic', color: '#1890ff' }}>
                  "{pitch.tagline}"
                </Text>
              )}
            </div>

            <div style={{ marginBottom: '24px' }}>
              <Title level={4}>Elevator Pitch</Title>
              {editing ? (
                <TextArea
                  value={editedPitch.elevatorPitch}
                  onChange={(e) => setEditedPitch({...editedPitch, elevatorPitch: e.target.value})}
                  rows={3}
                />
              ) : (
                <Paragraph style={{ fontSize: '16px' }}>
                  {pitch.elevatorPitch}
                </Paragraph>
              )}
            </div>

            <Row gutter={[16, 16]}>
              <Col xs={24} md={12}>
                <div style={{ marginBottom: '16px' }}>
                  <Title level={5}>Problem Statement</Title>
                  {editing ? (
                    <TextArea
                      value={editedPitch.problemStatement}
                      onChange={(e) => setEditedPitch({...editedPitch, problemStatement: e.target.value})}
                      rows={3}
                    />
                  ) : (
                    <Paragraph>{pitch.problemStatement}</Paragraph>
                  )}
                </div>
              </Col>
              <Col xs={24} md={12}>
                <div style={{ marginBottom: '16px' }}>
                  <Title level={5}>Solution</Title>
                  {editing ? (
                    <TextArea
                      value={editedPitch.solutionStatement}
                      onChange={(e) => setEditedPitch({...editedPitch, solutionStatement: e.target.value})}
                      rows={3}
                    />
                  ) : (
                    <Paragraph>{pitch.solutionStatement}</Paragraph>
                  )}
                </div>
              </Col>
            </Row>

            <div style={{ marginBottom: '16px' }}>
              <Title level={5}>Target Audience</Title>
              {editing ? (
                <TextArea
                  value={editedPitch.targetAudience}
                  onChange={(e) => setEditedPitch({...editedPitch, targetAudience: e.target.value})}
                  rows={2}
                />
              ) : (
                <Paragraph>{pitch.targetAudience}</Paragraph>
              )}
            </div>

            <div style={{ marginBottom: '16px' }}>
              <Title level={5}>Unique Value Proposition</Title>
              {editing ? (
                <TextArea
                  value={editedPitch.uniqueValueProposition}
                  onChange={(e) => setEditedPitch({...editedPitch, uniqueValueProposition: e.target.value})}
                  rows={2}
                />
              ) : (
                <Paragraph>{pitch.uniqueValueProposition}</Paragraph>
              )}
            </div>
          </Card>

          {pitch.landingPageCopy && (
            <Card title="Landing Page Content">
              <div style={{ marginBottom: '16px' }}>
                <Title level={5}>Hero Section</Title>
                <Paragraph style={{ fontSize: '18px', fontWeight: 'bold' }}>
                  {pitch.landingPageCopy.heroTitle}
                </Paragraph>
                <Paragraph style={{ fontSize: '16px', color: '#666' }}>
                  {pitch.landingPageCopy.heroSubtitle}
                </Paragraph>
              </div>

              {pitch.landingPageCopy.features && (
                <div style={{ marginBottom: '16px' }}>
                  <Title level={5}>Key Features</Title>
                  <ul>
                    {pitch.landingPageCopy.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}

              {pitch.landingPageCopy.callToAction && (
                <div>
                  <Title level={5}>Call to Action</Title>
                  <Tag color="blue" style={{ fontSize: '16px', padding: '8px 16px' }}>
                    {pitch.landingPageCopy.callToAction}
                  </Tag>
                </div>
              )}
            </Card>
          )}
        </Col>

        <Col xs={24} lg={8}>
          <Card title="Pitch Details" style={{ marginBottom: '24px' }}>
            <div style={{ marginBottom: '16px' }}>
              <Text strong>Industry:</Text>
              <br />
              <Tag color="blue">{pitch.industry || 'Not specified'}</Tag>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <Text strong>Tone:</Text>
              <br />
              <Tag color="green">{pitch.tone || 'Professional'}</Tag>
            </div>

            {pitch.colorPalette && (
              <div style={{ marginBottom: '16px' }}>
                <Text strong>Suggested Colors:</Text>
                <br />
                <div style={{ marginTop: '8px' }}>
                  {pitch.colorPalette.map((color, index) => (
                    <div
                      key={index}
                      style={{
                        display: 'inline-block',
                        width: '30px',
                        height: '30px',
                        backgroundColor: color,
                        margin: '2px',
                        borderRadius: '4px',
                        border: '1px solid #ddd'
                      }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}

            {pitch.logoConcept && (
              <div>
                <Text strong>Logo Concept:</Text>
                <br />
                <Paragraph style={{ marginTop: '8px' }}>
                  {pitch.logoConcept}
                </Paragraph>
              </div>
            )}
          </Card>

        </Col>
      </Row>
    </div>
  );
};

export default PitchResult;
