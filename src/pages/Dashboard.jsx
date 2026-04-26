import React, { useState, useEffect } from 'react';
import {
  Card,
  Button,
  Typography,
  Space,
  Row,
  Col,
  Empty,
  Spin,
  Tag,
  Popconfirm,
  message,
  Statistic,
  Progress
} from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getUserPitches, deletePitch } from '../services/pitchService';
import {
  PlusOutlined,
  EyeOutlined,
  DeleteOutlined,
  RocketOutlined,
  CalendarOutlined,
  BulbOutlined,
  StarOutlined,
  FireOutlined,
  ThunderboltOutlined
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
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <Spin size="large" />
          <div className="mt-4">
            <Text className="text-lg">Loading your pitches...</Text>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="animate-fade-in-up mb-12">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-4 mr-4">
                <RocketOutlined className="text-4xl text-white" />
              </div>
              <div>
                <Title level={1} className="mb-0 text-4xl lg:text-5xl font-bold gradient-text">
                  Welcome to PitchCraft!
                </Title>
                <Text className="text-lg text-gray-600">
                  Your AI-powered startup pitch generator
                </Text>
              </div>
            </div>

            <Paragraph className="text-xl text-gray-600 max-w-3xl mx-auto">
              Create professional startup pitches in minutes with AI. Generate names, taglines,
              elevator pitches, and landing page content that investors love.
            </Paragraph>
          </div>

          <Row gutter={[24, 24]} className="mb-8">
            <Col xs={24} sm={8}>
              <Card className="text-center card-hover">
                <Statistic
                  title={<span className="text-gray-600">Total Pitches</span>}
                  value={pitches.length}
                  prefix={<BulbOutlined className="text-blue-500" />}
                  valueStyle={{ color: '#3b82f6' }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={8}>
              <Card className="text-center card-hover">
                <Statistic
                  title={<span className="text-gray-600">This Month</span>}
                  value={pitches.filter(p => {
                    const date = p.createdAt?.toDate ? p.createdAt.toDate() : new Date(p.createdAt);
                    const now = new Date();
                    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
                  }).length}
                  prefix={<FireOutlined className="text-orange-500" />}
                  valueStyle={{ color: '#f97316' }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={8}>
              <Card className="text-center card-hover">
                <Statistic
                  title={<span className="text-gray-600">Success Rate</span>}
                  value={95}
                  suffix="%"
                  prefix={<StarOutlined className="text-yellow-500" />}
                  valueStyle={{ color: '#eab308' }}
                />
              </Card>
            </Col>
          </Row>

          <div className="text-center mb-8">
            <Button
              type="primary"
              size="large"
              icon={<PlusOutlined />}
              onClick={() => navigate('/create-pitch')}
              className="btn-primary h-14 px-8 text-lg"
            >
              Create New Pitch
            </Button>
          </div>
        </div>

        {pitches.length === 0 ? (
          <div className="animate-fade-in-up">
            <Card className="text-center py-16">
              <Empty
                image={<RocketOutlined className="text-6xl text-gray-300" />}
                description={
                  <div>
                    <Title level={3} className="text-gray-500 mb-4">
                      No pitches created yet
                    </Title>
                    <Text className="text-gray-400 text-lg">
                      Start your journey by creating your first AI-powered pitch
                    </Text>
                  </div>
                }
              >
                <Button
                  type="primary"
                  size="large"
                  icon={<PlusOutlined />}
                  onClick={() => navigate('/create-pitch')}
                  className="btn-primary h-12 px-8"
                >
                  Create Your First Pitch
                </Button>
              </Empty>
            </Card>
          </div>
        ) : (
          <div className="animate-fade-in-up">
            <Title level={2} className="text-center mb-8 text-gray-700">
              Your Pitches
            </Title>
            <Row gutter={[24, 24]}>
              {pitches.map((pitch, index) => {
                // Helper function to dynamically select a gradient for branding
                const getCardGradient = (id) => {
                  const colors = [
                    'from-purple-600 to-pink-500',
                    'from-blue-500 to-cyan-500',
                    'from-green-500 to-yellow-500',
                    'from-red-500 to-orange-500'
                  ];
                  // Simple hash based on pitch ID to ensure variety
                  const hash = pitch.id ? pitch.id.length % colors.length : 0;
                  return colors[hash];
                };

                return (
                  <Col xs={24} sm={12} lg={8} key={pitch.id}>
                    <Card
                      hoverable
                      className="!rounded-xl !shadow-xl !h-full !border-t-4 !border-purple-500/80 
                               !transition-shadow hover:!shadow-2xl hover:!shadow-purple-200/50"
                    variant='borderless'
                    >
                      <div
                        className={`h-20 !-mt-6 !-mx-6 !mb-4 !rounded-t-xl 
                                    !bg-gradient-to-r ${getCardGradient(pitch.id)} 
                                    !flex !flex-col !items-start !justify-center !p-4 !text-white`}
                      >
                        <Tag
                          color="cyan"
                          className="!font-bold !text-xs !mb-1 !bg-white/20 !border-none"
                          icon={<ThunderboltOutlined />}
                        >
                          AI Pitch
                        </Tag>
                        <Text className="!text-sm !text-white/90 !font-medium">
                          {pitch.industry || 'General Tech'}
                        </Text>
                      </div>

                      <div className="!px-0 !pt-0">
                        <Title level={4} className="!mb-1 !text-gray-900 !font-extrabold !text-xl">
                          {pitch.startupName || 'Untitled Project'}
                        </Title>

                        {pitch.tagline && (
                          <Text className="!text-purple-600 !font-semibold !text-sm !mb-3 !block">
                            {pitch.tagline}
                          </Text>
                        )}

                        <Paragraph
                          ellipsis={{ rows: 3, expandable: false }}
                          className="!text-gray-600 !mb-4 !leading-relaxed !min-h-[60px]"
                        >
                          {pitch.elevatorPitch || pitch.problemStatement || 'No detailed pitch summary available.'}
                        </Paragraph>
                      </div>

                      <div className="!mt-4 !pt-4 !border-t !border-gray-100 !flex !justify-between !items-center">
                        <Space size="small">
                          <Text className="!text-sm !text-gray-500">
                            <CalendarOutlined className="!mr-1" />
                            {formatDate(pitch.createdAt)}
                          </Text>
                        </Space>

                        <Space>
                          <Button
                            type="primary"
                            size="small"
                            icon={<EyeOutlined />}
                            onClick={() => navigate(`/pitch/${pitch.id}`)}
                            className="!bg-purple-600 hover:!bg-purple-700 !border-none"
                          >
                            View
                          </Button>
                          <Popconfirm
                            title="Delete this pitch?"
                            onConfirm={() => handleDeletePitch(pitch.id)}
                            okText="Yes"
                            cancelText="No"
                            okButtonProps={{ danger: true }}
                          >
                            <Button
                              type="default"
                              size="small"
                              danger
                              icon={<DeleteOutlined />}
                            />
                          </Popconfirm>
                        </Space>
                      </div>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;


