"use client";

import { Typography } from "antd";
import KanbanBoard from "./(components)/kanban";

const { Title, Text } = Typography;

export default function TaskPage() {

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Title level={2} style={{ marginBottom: '8px' }}>Task Management</Title>
        <Text type="secondary" style={{ fontSize: '16px' }}>
          Organize and track tasks with our interactive Kanban board. Drag and drop tasks between columns, manage subtasks with images, and collaborate with your team.
        </Text>
      </div>
      <KanbanBoard />
    </div>
  );
}