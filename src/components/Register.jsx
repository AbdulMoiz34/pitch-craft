import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  message,
  Divider,
} from "antd";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
  LockOutlined,
  RocketOutlined,
  MailOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

const Register = () => {
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    if (values.password !== values.confirmPassword) {
      message.error("Passwords do not match!");
      return;
    }

    setLoading(true);
    try {
      await signup(values.email, values.password);
      message.success("Registration successful! Welcome to PitchCraft!");
      navigate("/");
    } catch (error) {
      message.error("Registration failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 px-4 py-10 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl"></div>
      </div>

      <Card className="!w-full !max-w-lg !rounded-2xl !border-none !bg-white/10 backdrop-blur-lg !shadow-[0_8px_40px_rgba(0,0,0,0.25)] relative z-10 p-6 sm:p-8">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <div className="bg-white/20 p-4 rounded-2xl flex items-center justify-center">
              <RocketOutlined className="!text-yellow-400 text-5xl drop-shadow-[0_0_6px_rgba(255,212,59,0.8)] animate-bounce" />
            </div>
          </div>
          <Title
            level={2}
            className="!text-white !m-0 font-extrabold tracking-wide text-3xl"
          >
            Create Your Account
          </Title>
          <Text className="!text-white/80 text-base">
            Join PitchCraft and start your AI-powered startup journey 🚀
          </Text>
        </div>

        <Form
          name="register"
          layout="vertical"
          size="large"
          onFinish={onFinish}
          className="space-y-4"
        >
          <Form.Item
            name="email"
            label={<span className="!text-white font-medium">Email</span>}
            rules={[
              { required: true, message: "Please input your email!" },
              { type: "email", message: "Please enter a valid email!" },
            ]}
          >
            <Input
              prefix={<MailOutlined className="text-purple-400" />}
              placeholder="Enter your email"
              className="!rounded-xl !bg-white/90 !border-none !text-gray-800 placeholder-gray-500 focus:!bg-white focus:!shadow-lg transition-all"
            />
          </Form.Item>

          <Form.Item
            name="password"
            label={<span className="!text-white font-medium">Password</span>}
            rules={[
              { required: true, message: "Please input your password!" },
              { min: 6, message: "Password must be at least 6 characters!" },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-purple-400" />}
              placeholder="Create a password"
              className="!rounded-xl !bg-white/90 !border-none !text-gray-800 placeholder-gray-500 focus:!bg-white focus:!shadow-lg transition-all"
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label={
              <span className="!text-white font-medium">Confirm Password</span>
            }
            rules={[{ required: true, message: "Please confirm your password!" }]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-purple-400" />}
              placeholder="Confirm your password"
              className="!rounded-xl !bg-white/90 !border-none !text-gray-800 placeholder-gray-500 focus:!bg-white focus:!shadow-lg transition-all"
            />
          </Form.Item>

          <Form.Item className="!mb-4">
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
              className="!rounded-xl !border-none !bg-gradient-to-r from-blue-500 to-purple-600 hover:!from-blue-600 hover:!to-purple-700 hover:!scale-105 !transition-all !duration-300 !text-white !font-semibold !shadow-lg"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </Button>
          </Form.Item>
        </Form>

        <Divider className="!border-white/30 !my-5" />
        <div className="text-center">
          <Text className="!text-white/80">
            Already have an account?{" "}
            <Link
              to="/login"
              className="!text-yellow-300 hover:!text-yellow-200 hover:underline"
            >
              Login here
            </Link>
          </Text>
        </div>
      </Card>
    </div>
  );
};

export default Register;