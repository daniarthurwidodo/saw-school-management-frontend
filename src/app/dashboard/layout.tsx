"use client";

import { Layout, Menu, Button, Typography, Space } from "antd";
import {
  DashboardOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  ProfileOutlined,
  FileTextOutlined,
  UserOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { ReactNode, useState } from "react";
import Link from "next/link";

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const menuItems = [
    {
      key: "dashboard",
      icon: <DashboardOutlined />,
      label: <Link href="/dashboard">Dashboard</Link>,
    },
    {
      key: "tasks",
      icon: <ProfileOutlined />,
      label: <Link href="/dashboard/task">Tasks</Link>,
    },
     {
      key: "documents",
      icon: <FileTextOutlined />,
      label: <Link href="/dashboard/documents">Documents</Link>,
    },
     {
      key: "users",
      icon: <UserOutlined />,
      label: <Link href="/dashboard/users">Users</Link>,
    },
     {
      key: "settings",
      icon: <SettingOutlined />,
      label: <Link href="/dashboard/settings">Settings</Link>,
    },
  ];

  return (
    <Layout hasSider style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <Sider
        breakpoint="lg"
        collapsedWidth="0"
        theme="dark"
        width={250}
        trigger={null}
        collapsible
        collapsed={collapsed}
      >
        <div style={{ padding: "16px", color: "white" }}>
          <Title level={4} style={{ color: "#1890ff", margin: 0 }}>
            SAW School Management
          </Title>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          items={menuItems}
          defaultSelectedKeys={["dashboard"]}
        />
      </Sider>

      {/* Main Content */}
      <Layout>
        {/* Header */}
        <Header
          style={{
            background: "white",
            padding: "0 16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: "16px",
              width: 64,
              height: 64,
            }}
          />
          <Space>
            <span>Welcome, Admin</span>
            <Button type="primary" size="small">
              Logout
            </Button>
          </Space>
        </Header>

        {/* Page Content */}
        <Content
          style={{
            margin: "16px",
            background: "#f0f2f5",
            padding: 16,
            minHeight: 280,
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
