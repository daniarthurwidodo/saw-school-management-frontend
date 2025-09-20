'use client';

import React from 'react';
import { Form, Input, Select, Modal, Button } from 'antd';

const { TextArea } = Input;
const { Option } = Select;

export interface CreateTaskFormValues {
  title: string;
  description?: string;
  priority: string;
  status: string;
  dueDate?: string;
  assigneeId?: string;
}

interface CreateTaskModalProps {
  open: boolean;
  onCancel: () => void;
  onSubmit: (values: CreateTaskFormValues) => void;
  users?: Array<{ id: string; name: string; email: string; avatar: string }>;
}

const CreateTaskModal: React.FC<CreateTaskModalProps> = ({
  open,
  onCancel,
  onSubmit,
  users = []
}) => {
  const [form] = Form.useForm();

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const formattedValues = {
        ...values,
        dueDate: values.dueDate ? new Date(values.dueDate).toISOString() : undefined,
      };
      onSubmit(formattedValues);
      form.resetFields();
      onCancel();
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      title="Create New Task"
      open={open}
      onCancel={handleCancel}
      width={600}
      footer={[
        <Button key="back" onClick={handleCancel}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" onClick={handleSubmit}>
          Create Task
        </Button>,
      ]}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          priority: 'medium',
          status: 'todo'
        }}
      >
        <Form.Item
          name="title"
          label="Task Title"
          rules={[{ required: true, message: 'Please enter a task title' }]}
        >
          <Input placeholder="Enter task title" />
        </Form.Item>

        <Form.Item
          name="description"
          label="Description"
        >
          <TextArea placeholder="Enter task description" rows={4} />
        </Form.Item>

        <div style={{ display: 'flex', gap: '16px' }}>
          <Form.Item
            name="priority"
            label="Priority"
            style={{ flex: 1 }}
            rules={[{ required: true, message: 'Please select priority' }]}
          >
            <Select placeholder="Select priority">
              <Option value="high">High Priority</Option>
              <Option value="medium">Medium Priority</Option>
              <Option value="low">Low Priority</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="status"
            label="Status"
            style={{ flex: 1 }}
            rules={[{ required: true, message: 'Please select status' }]}
          >
            <Select placeholder="Select status">
              <Option value="todo">To Do</Option>
              <Option value="in-progress">In Progress</Option>
              <Option value="review">Review</Option>
              <Option value="completed">Completed</Option>
            </Select>
          </Form.Item>
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          <Form.Item
            name="dueDate"
            label="Due Date"
            style={{ flex: 1 }}
          >
            <input
              type="date"
              style={{
                width: '100%',
                padding: '4px 11px',
                border: '1px solid #d9d9d9',
                borderRadius: '6px',
                fontSize: '14px'
              }}
              placeholder="Select due date"
              min={new Date().toISOString().split('T')[0]}
            />
          </Form.Item>

          <Form.Item
            name="assigneeId"
            label="Assignee"
            style={{ flex: 1 }}
          >
            <Select placeholder="Select assignee" allowClear>
              {users.map(user => (
                <Option key={user.id} value={user.id}>
                  {user.name}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </div>
      </Form>
    </Modal>
  );
};

export default CreateTaskModal;