import { useState, useEffect } from 'react';
import {
  Card,
  Button,
  Typography,
  Row,
  Col,
  Empty,
  Spin,
  Tag,
  Popconfirm,
  message
} from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getUserPitches, deletePitch } from '../services/pitchService';
import {
  PlusOutlined,
  EyeOutlined,
  DeleteOutlined,
  RocketOutlined,
  CalendarOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

const Dashboard = () => {
  const [pitches, setPitches] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      fetchPitches();
    }
  }, [currentUser]);

  const fetchPitches = async () => {
    try {
      const userPitches = await getUserPitches(currentUser.uid);
      setPitches(userPitches);
    } catch (error) {
      console.error('Error fetching pitches:', error);
      message.error('Failed to load pitches');
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePitch = async (pitchId) => {
    try {
      await deletePitch(pitchId);
      setPitches(pitches.filter(pitch => pitch.id !== pitchId));
      message.success('Pitch deleted successfully');
    } catch (error) {
      console.error('Error deleting pitch:', error);
      message.error('Failed to delete pitch');
    }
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

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ marginBottom: '32px' }}>
        <Title level={2}>
          <RocketOutlined style={{ marginRight: '12px', color: '#1890ff' }} />
          Welcome to PitchCraft!
        </Title>
        <Paragraph style={{ fontSize: '16px', color: '#666' }}>
          Your AI-powered startup pitch generator. Create professional pitches in minutes.
        </Paragraph>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <Button
          type="primary"
          size="large"
          icon={<PlusOutlined />}
          onClick={() => navigate('/create-pitch')}
        >
          Create New Pitch
        </Button>
      </div>

      {pitches.length === 0 ? (
        <Card>
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="No pitches created yet"
          >
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => navigate('/create-pitch')}
            >
              Create Your First Pitch
            </Button>
          </Empty>
        </Card>
      ) : (
        <Row gutter={[16, 16]}>
          {pitches.map((pitch) => (
            <Col xs={24} sm={12} lg={8} key={pitch.id}>
              <Card
                hoverable
                actions={[
                  <Button
                    type="text"
                    icon={<EyeOutlined />}
                    onClick={() => navigate(`/pitch/${pitch.id}`)}
                  >
                    View
                  </Button>,
                  <Popconfirm
                    title="Delete this pitch?"
                    description="This action cannot be undone."
                    onConfirm={() => handleDeletePitch(pitch.id)}
                    okText="Yes"
                    cancelText="No"
                  >
                    <Button
                      type="text"
                      danger
                      icon={<DeleteOutlined />}
                    >
                      Delete
                    </Button>
                  </Popconfirm>
                ]}
                style={{ height: '100%' }}
              >
                <div style={{ marginBottom: '12px' }}>
                  <Title level={4} style={{ margin: 0, color: '#1890ff' }}>
                    {pitch.startupName || 'Untitled Pitch'}
                  </Title>
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    <CalendarOutlined style={{ marginRight: '4px' }} />
                    {formatDate(pitch.createdAt)}
                  </Text>
                </div>

                <Paragraph
                  ellipsis={{ rows: 3 }}
                  style={{ marginBottom: '12px' }}
                >
                  {pitch.elevatorPitch || pitch.originalIdea || 'No description available'}
                </Paragraph>

                {pitch.tagline && (
                  <Tag color="blue" style={{ marginBottom: '8px' }}>
                    {pitch.tagline}
                  </Tag>
                )}

                <div style={{ marginTop: '12px' }}>
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    Industry: {pitch.industry || 'Not specified'}
                  </Text>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
};

export default Dashboard;
