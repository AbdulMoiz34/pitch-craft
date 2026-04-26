import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  message,
  Select,
  Row,
  Col,
  Steps,
  Progress,
} from "antd";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { generatePitch, generateLandingPage } from "../services/geminiService";
import { savePitch } from "../services/pitchService";
import {
  RocketOutlined,
  BulbOutlined,
  SendOutlined,
  ThunderboltOutlined,
  StarOutlined,
  CheckCircleOutlined,
  LoadingOutlined,
} from "@ant-design/icons";
import { downloadFile } from "../helpers";

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;
const { Option } = Select;

const CreatePitch = () => {
  const [loading, setLoading] = useState(false);
  const [generatedPitch, setGeneratedPitch] = useState(null);
  const [landingPageCode, setLandingPageCode] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    setLoading(true);
    setCurrentStep(1);
    try {
      console.log(values);
      const pitchData = await generatePitch(values.idea, values.tone);
      console.log(pitchData);
      const fullPitchData = { ...pitchData, ...values };
      setGeneratedPitch(fullPitchData);

      // Generate landing page
      setCurrentStep(2);
      message.success("Pitch generated successfully! 🎉");
      message.info("Generating landing page...");

      const landingPage = await generateLandingPage(fullPitchData);
      setLandingPageCode(landingPage);
      setCurrentStep(3);
      message.success("Landing page generated successfully! 🚀");
    } catch (error) {
      message.error("Failed to generate pitch. Please try again.");
      setCurrentStep(0);
    } finally {
      setLoading(false);
    }
  };

  const handleSavePitch = async () => {
    if (!generatedPitch) return;
    try {
      const pitchDataToSave = {
        ...generatedPitch,
        ...(landingPageCode && { landingPageCode })
      };
      const pitchId = await savePitch(currentUser.uid, pitchDataToSave);
      message.success("Pitch saved successfully! 🚀");
      navigate(`/pitch/${pitchId}`);
    } catch {
      message.error("Failed to save pitch.");
    }
  };

  const steps = [
    { title: "Describe Idea", icon: <BulbOutlined /> },
    { title: "AI Processing", icon: <ThunderboltOutlined /> },
    { title: "Landing Page", icon: <RocketOutlined /> },
    { title: "Review & Save", icon: <CheckCircleOutlined /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f4ff] via-[#f8f1ff] to-[#fff0f8] flex flex-col items-center py-16 px-4">
      <div className="text-center mb-14 animate-fade-in-up">
        <div className="flex items-center justify-center mb-5">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-4 mr-4 shadow-lg">
            <RocketOutlined className="text-4xl text-white" />
          </div>
          <div>
            <Title
              level={1}
              className="text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600"
            >
              Create Your Pitch
            </Title>
            <Text className="text-lg text-gray-500">
              Turn your startup idea into a powerful pitch with AI
            </Text>
          </div>
        </div>
      </div>

      {!generatedPitch && !loading && (
        <Card className="w-full max-w-4xl p-10 rounded-3xl shadow-xl bg-white/80 backdrop-blur-lg border border-gray-100 animate-fade-in-up">
          <Title
            level={3}
            className="text-gray-800 flex items-center gap-2 mb-6"
          >
            <BulbOutlined className="text-blue-500 text-2xl" />
            Tell Us About Your Startup
          </Title>

          <Form layout="vertical" onFinish={onFinish} size="large">
            <Form.Item
              name="idea"
              label="Your Startup Idea"
              rules={[
                { required: true, message: "Please describe your startup idea!" },
                { min: 20, message: "Minimum 20 characters required!" },
              ]}
            >
              <TextArea
                rows={6}
                placeholder="Describe your startup idea, problem, target audience, and uniqueness..."
                className="rounded-xl border-2 border-gray-200 focus:border-purple-500 transition-colors text-lg"
              />
            </Form.Item>

            <Row gutter={[24, 24]}>
              <Col xs={24} md={12}>
                <Form.Item
                  name="industry"
                  label="Industry"
                  rules={[{ required: true, message: "Please select an industry!" }]}
                >
                  <Select placeholder="Select Industry" className="rounded-xl">
                    <Option value="technology">🚀 Technology</Option>
                    <Option value="healthcare">🏥 Healthcare</Option>
                    <Option value="education">📚 Education</Option>
                    <Option value="ecommerce">🛒 E-commerce</Option>
                    <Option value="finance">💰 Finance</Option>
                    <Option value="food">🍕 Food</Option>
                    <Option value="transportation">🚗 Transportation</Option>
                    <Option value="other">⚙️ Other</Option>
                  </Select>
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  name="tone"
                  label="Pitch Tone"
                  rules={[{ required: true, message: "Please select a tone!" }]}
                >
                  <Select placeholder="Select Tone" className="rounded-xl">
                    <Option value="professional">💼 Professional</Option>
                    <Option value="casual">😊 Casual</Option>
                    <Option value="creative">🎨 Creative</Option>
                    <Option value="technical">⚙️ Technical</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              icon={<SendOutlined />}
              className="h-14 mt-6 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-xl font-semibold text-lg shadow-lg hover:shadow-2xl transform hover:scale-[1.03] transition-all duration-300 border-none"
            >
              Generate Pitch with AI
            </Button>
          </Form>
        </Card>
      )}

      {loading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fade-in">
          <Card className="p-8 max-w-md mx-4 text-center shadow-2xl rounded-2xl backdrop-blur-xl bg-white/90">
            <LoadingOutlined className="text-5xl text-blue-500 mb-5 animate-spin" />
            <Title level={3} className="text-gray-700 mb-2">
              {currentStep === 1 ? "AI is Crafting Your Pitch ✨" : "AI is Creating Your Landing Page 🚀"}
            </Title>
            <Text className="text-gray-500">
              {currentStep === 1 ? "This usually takes 10–30 seconds" : "Generating beautiful landing page..."}
            </Text>
            <Progress
              percent={currentStep === 1 ? 50 : 90}
              strokeColor={{ "0%": "#3b82f6", "100%": "#8b5cf6" }}
              className="mt-6"
            />
          </Card>
        </div>
      )}

      {generatedPitch && !landingPageCode && !loading && (
        <div className="w-full max-w-6xl animate-fade-in-up">
          <Card className="shadow-2xl border-0 rounded-3xl overflow-hidden backdrop-blur-lg bg-white/80">
            <div className="bg-gradient-to-r from-green-500 to-blue-600 p-8 text-white rounded-t-3xl">
              <Title level={3} className="text-white mb-0">
                Pitch Generated Successfully 🎉
              </Title>
              <Text>Review your AI-powered pitch below.</Text>
            </div>

            <div className="p-8 space-y-8">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-100 shadow-inner">
                <Title level={4} className="text-blue-700 mb-2">
                  <StarOutlined className="mr-2" /> Startup Name
                </Title>
                <Text className="text-2xl font-bold text-blue-900">
                  {generatedPitch.startupName}
                </Text>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100 shadow-inner">
                <Title level={4} className="text-purple-700 mb-2">
                  <RocketOutlined className="mr-2" /> Tagline
                </Title>
                <Text className="text-xl italic text-purple-900">
                  "{generatedPitch.tagline}"
                </Text>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-2xl border border-green-100 shadow-inner">
                <Title level={4} className="text-green-700 mb-2">
                  <ThunderboltOutlined className="mr-2" /> Elevator Pitch
                </Title>
                <Paragraph className="text-lg text-green-900">
                  {generatedPitch.elevatorPitch}
                </Paragraph>
              </div>

              <Row gutter={[24, 24]}>
                <Col xs={24} md={12}>
                  <Card
                    title="Problem Statement"
                    className="rounded-2xl border border-orange-100 bg-gradient-to-br from-orange-50 to-red-50"
                  >
                    <Paragraph className="text-orange-900">
                      {generatedPitch.problemStatement}
                    </Paragraph>
                  </Card>
                </Col>
                <Col xs={24} md={12}>
                  <Card
                    title="Solution"
                    className="rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50 to-cyan-50"
                  >
                    <Paragraph className="text-teal-900">
                      {generatedPitch.solutionStatement}
                    </Paragraph>
                  </Card>
                </Col>
              </Row>

              <div className="flex gap-4 justify-end">
                <Button
                  onClick={handleSavePitch}
                  type="primary"
                  size="large"
                  icon={<RocketOutlined />}
                  className="h-12 bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 border-0 rounded-xl font-semibold text-lg shadow-lg hover:shadow-2xl transform hover:scale-[1.05] transition-all duration-300"
                >
                  Save Pitch
                </Button>
                <Button
                  size="large"
                  className="h-12 border-2 border-gray-300 hover:border-gray-400 rounded-xl font-semibold text-lg"
                  onClick={() => {
                    setGeneratedPitch(null);
                    setCurrentStep(0);
                  }}
                >
                  Regenerate
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {generatedPitch && landingPageCode && !loading && (
        <div className="w-full max-w-7xl animate-fade-in-up">
          <Card className="shadow-2xl border-0 rounded-3xl overflow-hidden backdrop-blur-lg bg-white/80 mb-6">
            <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-8 text-white rounded-t-3xl">
              <Title level={3} className="text-white mb-0">
                Landing Page Generated Successfully 🚀
              </Title>
              <Text>Your AI-powered landing page is ready!</Text>
            </div>

            <div className="p-8">
              <div className="mb-6">
                <Title level={4} className="text-gray-800 mb-4">
                  Landing Page Preview
                </Title>
                <div className="border-2 border-gray-200 rounded-xl overflow-hidden">
                  <iframe
                    srcDoc={landingPageCode}
                    className="w-full h-96 border-0"
                    title="Landing Page Preview"
                  />
                </div>
              </div>

              <div className="mb-6">
                <Title level={4} className="text-gray-800 mb-4">
                  HTML Code
                </Title>
                <div className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
                  <pre className="text-green-400 text-sm">
                    <code>{landingPageCode}</code>
                  </pre>
                </div>
              </div>

              <div className="flex gap-4 justify-end">
                <Button
                  onClick={() => downloadFile(landingPageCode)}
                  type="primary"
                  size="large"
                  icon={<RocketOutlined />}
                  className="h-12 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 border-0 rounded-xl font-semibold text-lg shadow-lg hover:shadow-2xl transform hover:scale-[1.05] transition-all duration-300"
                >
                  Download Landing Page
                </Button>
                <Button
                  onClick={handleSavePitch}
                  type="primary"
                  size="large"
                  icon={<CheckCircleOutlined />}
                  className="h-12 bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 border-0 rounded-xl font-semibold text-lg shadow-lg hover:shadow-2xl transform hover:scale-[1.05] transition-all duration-300"
                >
                  Save Everything
                </Button>
                <Button
                  size="large"
                  className="h-12 border-2 border-gray-300 hover:border-gray-400 rounded-xl font-semibold text-lg"
                  onClick={() => {
                    setGeneratedPitch(null);
                    setLandingPageCode(null);
                    setCurrentStep(0);
                  }}
                >
                  Start Over
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default CreatePitch;