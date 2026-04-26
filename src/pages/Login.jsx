import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  message,
  Divider,
  Row,
  Col,
} from "antd";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
  UserOutlined,
  LockOutlined,
  RocketOutlined,
  BulbOutlined,
  StarOutlined,
} from "@ant-design/icons";

const { Title, Text, Paragraph } = Typography;

const Login = () => {
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await login(values.email, values.password);
      message.success("Welcome back! 🚀");
      navigate("/");
    } catch (error) {
      message.error("Login failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-[#2E026D] via-[#5A189A] to-[#C77DFF] p-6 overflow-hidden">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-100px] right-[-120px] w-[300px] h-[300px] bg-pink-400 opacity-20 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-100px] left-[-120px] w-[300px] h-[300px] bg-blue-400 opacity-20 blur-[150px] rounded-full" />
      </div>

      <div className="w-full max-w-6xl mx-auto">
        <Row gutter={[40, 40]} className="items-center">
          <Col xs={24} lg={12} className="text-center lg:text-left text-white">
            <div className="animate__animated animate__fadeInUp">
              <div className="flex items-center justify-center lg:justify-start mb-8">
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl mr-4">
                  <RocketOutlined className="text-4xl text-yellow-300" />
                </div>
                <div>
                  <Title level={1} className="!text-white !mb-0 !text-5xl font-extrabold">
                    PitchCraft
                  </Title>
                  <Text className="!text-lg opacity-80">Your AI Startup Partner</Text>
                </div>
              </div>

              <Title level={2} className="!text-3xl lg:!text-4xl !text-white font-semibold mb-6 leading-snug">
                Turn Your Ideas Into{" "}
                <span className="bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
                  Winning Pitches
                </span>
              </Title>

              <Paragraph className="!text-white/80 text-lg mb-8 max-w-lg mx-auto lg:mx-0">
                PitchCraft helps you build startup pitches that impress investors.
                Create names, taglines, and elevator pitches — all powered by AI.
              </Paragraph>

              <div className="space-y-4 text-left">
                <div className="flex items-center">
                  <StarOutlined className="!text-yellow-400 text-xl mr-3" />
                  <Text className="!text-white/90">AI-powered pitch generation</Text>
                </div>
                <div className="flex items-center">
                  <BulbOutlined className="!text-yellow-400 text-xl mr-3" />
                  <Text className="!text-white/90">Instant creative suggestions</Text>
                </div>
                <div className="flex items-center">
                  <RocketOutlined className="!text-yellow-400 text-xl mr-3" />
                  <Text className="!text-white/90">Save and export your ideas</Text>
                </div>
              </div>
            </div>
          </Col>

          <Col xs={24} lg={12}>
            <Card
              className="backdrop-blur-2xl shadow-2xl border-white/20 rounded-3xl overflow-hidden"
              style={{
                background: "rgba(255, 255, 255, 0.12)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
              }}
            >
              <div className="text-center mb-8">
                <Title level={3} className="!text-white mb-2">
                  Welcome Back 👋
                </Title>
                <Text className="!text-white/80">Login to continue your journey</Text>
              </div>

              <Form layout="vertical" onFinish={onFinish} size="large">
                <Form.Item
                  label={<span className="!text-white font-medium">Email</span>}
                  name="email"
                  rules={[
                    { required: true, message: "Please enter your email" },
                    { type: "email", message: "Enter a valid email" },
                  ]}
                >
                  <Input
                    prefix={<UserOutlined className="text-gray-400" />}
                    placeholder="Enter your email"
                    className="h-12 bg-white/90 border-0 rounded-xl"
                  />
                </Form.Item>

                <Form.Item
                  label={<span className="text-white font-medium">Password</span>}
                  name="password"
                  rules={[{ required: true, message: "Please enter your password" }]}
                >
                  <Input.Password
                    prefix={<LockOutlined className="text-gray-400" />}
                    placeholder="Enter your password"
                    className="h-12 bg-white/90 border-0 rounded-xl"
                  />
                </Form.Item>

                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={loading}
                    block
                    className="h-12 rounded-xl bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 border-0 font-semibold text-lg hover:scale-[1.02] transition-all shadow-lg"
                  >
                    {loading ? "Signing in..." : "Sign In"}
                  </Button>
                </Form.Item>
              </Form>

              <div className="text-center">
                <Text className="text-white/80">
                  Don't have an account?{" "}
                  <Link
                    to="/signup"
                    className="!text-yellow-400 hover:!text-yellow-300 font-semibold transition"
                  >
                    Create one
                  </Link>
                </Text>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Login;