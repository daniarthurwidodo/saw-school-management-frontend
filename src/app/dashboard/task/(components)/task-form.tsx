'use client';

import React from 'react';
import { Form, Input, Select, Modal, Button } from 'antd';

const { TextArea } = Input;
const { Option } = Select;

interface TaskFormValues {
  title: string;
  description?: string;
  label?: string;
}

interface TaskFormProps {
  open: boolean;
  onCancel: () => void;
  onSubmit: (values: TaskFormValues) => void;
  initialValues?: Partial<TaskFormValues>;
  mode: 'create' | 'edit';
}

const TaskForm: React.FC<TaskFormProps> = ({ 
  open, 
  onCancel, 
  onSubmit, 
  initialValues = {}, 
  mode 
}) => {
  const [form] = Form.useForm();
  
  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      onSubmit(values);
      form.resetFields();
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  return (
    <Modal
      title={mode === 'create' ? 'Create New Task' : 'Edit Task'}
      open={open}
      onCancel={() => {
        form.resetFields();
        onCancel();
      }}
      footer={[
        <Button key="back" onClick={onCancel}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" onClick={handleSubmit}>
          {mode === 'create' ? 'Create Task' : 'Update Task'}
        </Button>,
      ]}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues}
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
        
        <Form.Item
          name="label"
          label="Label"
        >
          <Select placeholder="Select a label">
            <Option value="High Priority">High Priority</Option>
            <Option value="Medium Priority">Medium Priority</Option>
            <Option value="Low Priority">Low Priority</Option>
            <Option value="Completed">Completed</Option>
            <Option value="In Progress">In Progress</Option>
            <Option value="Review">Review</Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default TaskForm;