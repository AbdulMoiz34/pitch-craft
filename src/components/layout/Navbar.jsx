import React, { useState } from "react";
import { Layout, Menu, Button, Typography, Drawer } from "antd";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import {
  HomeOutlined,
  PlusOutlined,
  LogoutOutlined,
  RocketOutlined,
  MenuOutlined,
  CloseOutlined,
} from "@ant-design/icons";

const { Header } = Layout;
const { Title } = Typography;

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const menuItems = [
    {
      key: "/",
      icon: <HomeOutlined className="!text-white" />,
      label: <Link to="/">Dashboard</Link>,
    },
    {
      key: "/create-pitch",
      icon: <PlusOutlined className="!text-white" />,
      label: <Link to="/create-pitch">Create Pitch</Link>,
    },
  ];

  const selectedKeys = [location.pathname];

  return (
    <Header
      className="!flex !items-center !justify-between !px-6 sm:!px-10 !py-3 
                 !bg-gradient-to-r !from-[#2E026D]/95 !via-[#5A189A]/95 !to-[#C77DFF]/95 
                 !backdrop-blur-sm !shadow-xl !border-b !border-white/10 !relative !z-50"
    >
      <div
        className="!flex !items-center cursor-pointer"
        onClick={() => navigate("/")}
      >
        <div
          className="!bg-white/20 !rounded-xl !flex !items-center !justify-center 
                     hover:!scale-110 !transition-transform !duration-200 !ring-2 !ring-yellow-400/50"
        >
          <RocketOutlined className="!text-yellow-400 !text-2xl drop-shadow-[0_0_8px_rgba(255,212,59,1)]" />
        </div>
        <div>
          <Title
            level={4}
            className="!ml-2 !text-white !font-extrabold !tracking-wider !leading-none"
          >
            PitchCraft
          </Title>
        </div>
      </div>

      {currentUser && (
        <div className="!hidden md:!flex !items-center !gap-6">
          <Menu
            mode="horizontal"
            selectedKeys={selectedKeys}
            items={menuItems}
            theme="dark"
            className="!bg-transparent !border-none !font-semibold !text-base
                       [&_.ant-menu-item]:!text-white 
                       [&_.ant-menu-item>a]:!text-white 
                       [&_.ant-menu-item-selected]:!bg-white/10 
                       [&_.ant-menu-item-selected>a]:!text-yellow-300 
                       [&_.ant-menu-item:hover>a]:!text-yellow-300 
                       !transition-all !duration-200"
          />

          <Button
            onClick={handleLogout}
            icon={<LogoutOutlined />}
            className="!rounded-lg !border-none !px-5 !h-10 !font-semibold !text-white 
                       !bg-gradient-to-r !from-red-600 !to-pink-600 hover:!from-red-500 hover:!to-pink-500
                       hover:!shadow-red-500/50 !shadow-lg !transition-all !duration-200"
          >
            Logout
          </Button>
        </div>
      )}

      {currentUser && (
        <button
          onClick={() => setDrawerOpen(true)}
          className="md:!hidden !text-white !cursor-pointer !text-2xl hover:!text-yellow-300 !transition-colors !duration-200"
        >
          <MenuOutlined />
        </button>
      )}

      <Drawer
        title={
          <div className="!flex !items-center !gap-2">
            <RocketOutlined className="!text-yellow-400 !text-xl" />
            <span className="!text-lg !font-semibold !text-white">
              PitchCraft
            </span>
          </div>
        }
        placement="right"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        closeIcon={<CloseOutlined className="!text-white !text-lg" />}
        styles={{
          body: {
            background: "linear-gradient(135deg, #2E026D, #5A189A, #C77DFF)",
            paddingTop: "2rem",
          },
          header: {
            background: "linear-gradient(135deg, #2E026D, #5A189A)",
            color: "#fff",
          }
        }}
      >
        <Menu
          mode="vertical"
          selectedKeys={selectedKeys}
          items={menuItems.map((item) => ({
            ...item,
            label: (
              <Link to={item.key} onClick={() => setDrawerOpen(false)}>
                {item.label.props.children}
              </Link>
            ),
          }))}
          className="!bg-transparent !border-none !font-semibold !text-lg 
                     [&_.ant-menu-item]:!text-white [&_.ant-menu-item>a]:!text-white
                     [&_.ant-menu-item:hover>a]:!text-yellow-300 
                     [&_.ant-menu-item-selected]:!bg-white/10 
                     [&_.ant-menu-item-selected>a]:!text-yellow-300"
        />
        <div className="!mt-8 !flex !justify-center">
          <Button
            onClick={handleLogout}
            icon={<LogoutOutlined />}
            className="!rounded-lg !border-none !px-5 !h-10 !font-semibold !text-white 
                       !bg-gradient-to-r !from-red-600 !to-pink-600 hover:!shadow-lg hover:!scale-[1.02] 
                       !transition-all !duration-200"
            block
          >
            Logout
          </Button>
        </div>
      </Drawer>
    </Header>
  );
};

export default Navbar;