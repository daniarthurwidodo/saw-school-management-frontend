"use client";

import { 
  Row, 
  Col, 
  Card, 
  Typography, 
  Button, 
  Space, 
  Statistic, 
  List, 
  Divider 
} from "antd";
import { 
  UsergroupAddOutlined, 
  TeamOutlined, 
  BookOutlined, 
  CalendarOutlined, 
  ArrowUpOutlined, 
  ArrowDownOutlined,
  DragOutlined,
  AppstoreOutlined
} from "@ant-design/icons";

const { Title, Text } = Typography;

export default function DashboardPage() {
  const statData = [
    {
      title: "Total Students",
      value: 1248,
      change: 12,
      icon: <UsergroupAddOutlined />,
      color: "#1890ff"
    },
    {
      title: "Total Teachers",
      value: 86,
      change: 3,
      icon: <TeamOutlined />,
      color: "#52c41a"
    },
    {
      title: "Courses Offered",
      value: 42,
      change: 5,
      icon: <BookOutlined />,
      color: "#fa8c16"
    },
    {
      title: "Active Classes",
      value: 64,
      change: 8,
      icon: <CalendarOutlined />,
      color: "#722ed1"
    }
  ];

  const activities = [
    {
      title: "New Student Registration",
      description: "John Doe was registered for Algebra I",
      time: "2 hours ago"
    },
    {
      title: "Grade Submission",
      description: "Math quiz grades submitted for Class 10A",
      time: "4 hours ago"
    },
    {
      title: "Attendance Recorded",
      description: "Daily attendance recorded for 12 classes",
      time: "Yesterday"
    }
  ];

  const quickActions = [
    {
      title: "Add New Student",
      type: "primary",
      size: "large"
    },
    {
      title: "Record Attendance",
      type: "primary",
      size: "large"
    },
    {
      title: "Submit Grades",
      type: "primary",
      size: "large"
    }
  ];

  const examples = [
    {
      title: "Drag and Drop Example",
      description: "Example using @hello-pangea/dnd for drag and drop functionality",
      icon: <DragOutlined />,
      link: "/drag-and-drop-example"
    },
    {
      title: "Trello Board Example",
      description: "Example using react-trello for a Trello-like board",
      icon: <AppstoreOutlined />,
      link: "/trello-example"
    },
    {
      title: "Task Management",
      description: "View and manage tasks with subtasks and images",
      icon: <AppstoreOutlined />,
      link: "/task"
    }
  ];

  return (
    <div>
      <Title level={3} style={{ marginBottom: 24 }}>School Overview</Title>
      
      {/* Stats Grid */}
      <Row gutter={[16, 16]} style={{ marginBottom: 32 }}>
        {statData.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card>
              <Statistic
                title={stat.title}
                value={stat.value}
                prefix={stat.icon}
                valueStyle={{ color: stat.color }}
                suffix={
                  <span style={{ 
                    color: stat.change >= 0 ? '#52c41a' : '#ff4d4f',
                    fontSize: '14px'
                  }}>
                    {stat.change >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />} {Math.abs(stat.change)}%
                  </span>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]}>
        {/* Recent Activity */}
        <Col xs={24} lg={12} xl={8}>
          <Card
            title="Recent Activity"
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column'
            }}
            styles={{
              body: {
                flex: 1,
                display: 'flex',
                flexDirection: 'column'
              }
            }}
          >
            <div style={{ flex: 1 }}>
              <List
                itemLayout="vertical"
                dataSource={activities}
                renderItem={(item, index) => (
                  <List.Item key={index}>
                    <List.Item.Meta
                      title={<Text strong>{item.title}</Text>}
                      description={item.description}
                    />
                    <Text type="secondary" style={{ fontSize: '12px' }}>{item.time}</Text>
                  </List.Item>
                )}
              />
            </div>
            <Divider style={{ margin: '12px 0' }} />
            <Button type="primary" style={{ alignSelf: 'stretch' }}>View All Activity</Button>
          </Card>
        </Col>

        {/* Quick Actions */}
        <Col xs={24} lg={12} xl={8}>
          <Card
            title="Quick Actions"
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column'
            }}
            styles={{
              body: {
                flex: 1,
                display: 'flex',
                flexDirection: 'column'
              }
            }}
          >
            <Space direction="vertical" style={{ width: '100%', flex: 1 }}>
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  type={action.type as "primary" | "default" | "dashed" | "link" | "text"}
                  size={action.size as "large" | "middle" | "small"}
                  style={{ width: '100%', height: 60 }}
                >
                  {action.title}
                </Button>
              ))}
            </Space>
          </Card>
        </Col>

        {/* Component Examples */}
        <Col xs={24} lg={24} xl={8}>
          <Card
            title="Component Examples"
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column'
            }}
            styles={{
              body: {
                flex: 1,
                display: 'flex',
                flexDirection: 'column'
              }
            }}
          >
            <Space direction="vertical" style={{ width: '100%', flex: 1 }}>
              {examples.map((example, index) => (
                <Button
                  key={index}
                  type="default"
                  size="large"
                  style={{ width: '100%', height: 60 }}
                  href={example.link}
                >
                  <Space>
                    {example.icon}
                    <span>
                      <div>{example.title}</div>
                      <Text type="secondary" style={{ fontSize: '12px' }}>{example.description}</Text>
                    </span>
                  </Space>
                </Button>
              ))}
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
}