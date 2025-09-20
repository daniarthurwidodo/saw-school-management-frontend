'use client';

import React, { useState } from 'react';
import { Form, Input, Select, Modal, Button, Upload, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import ImageThumbnail from './ImageThumbnail';

const { TextArea } = Input;
const { Option } = Select;

export interface CreateSubtaskFormValues {
  title: string;
  description?: string;
  priority: string;
  status: string;
  dueDate?: string;
  assigneeId?: string;
  images?: string[];
}

interface CreateSubtaskModalProps {
  open: boolean;
  onCancel: () => void;
  onSubmit: (values: CreateSubtaskFormValues) => void;
  parentTaskTitle: string;
  users?: Array<{ id: string; name: string; email: string; avatar: string }>;
}

const CreateSubtaskModal: React.FC<CreateSubtaskModalProps> = ({
  open,
  onCancel,
  onSubmit,
  parentTaskTitle,
  users = []
}) => {
  const [form] = Form.useForm();
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const formattedValues = {
        ...values,
        dueDate: values.dueDate ? new Date(values.dueDate).toISOString() : undefined,
        images: uploadedImages,
      };
      onSubmit(formattedValues);
      form.resetFields();
      setUploadedImages([]);
      onCancel();
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    setUploadedImages([]);
    onCancel();
  };

  const handleImageUpload = (file: File) => {
    // Simulate file upload - in real app, you'd upload to a server
    const fileName = `images/${Date.now()}-${file.name}`;
    setUploadedImages(prev => [...prev, fileName]);
    message.success(`${file.name} uploaded successfully`);
    return false; // Prevent auto upload
  };

  const handleImageRemove = (fileName: string) => {
    setUploadedImages(prev => prev.filter(img => img !== fileName));
  };

  return (
    <Modal
      title={
        <div>
          <div>Create New Subtask</div>
          <div style={{ fontSize: '12px', color: '#666', fontWeight: 'normal' }}>
            Parent: {parentTaskTitle}
          </div>
        </div>
      }
      open={open}
      onCancel={handleCancel}
      width={550}
      footer={[
        <Button key="back" onClick={handleCancel}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" onClick={handleSubmit}>
          Create Subtask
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
          label="Subtask Title"
          rules={[{ required: true, message: 'Please enter a subtask title' }]}
        >
          <Input placeholder="Enter subtask title" />
        </Form.Item>

        <Form.Item
          name="description"
          label="Description"
        >
          <TextArea placeholder="Enter subtask description" rows={3} />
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

        {/* Image Upload Section */}
        <Form.Item label="Attach Images">
          <Upload
            beforeUpload={handleImageUpload}
            accept="image/*"
            multiple
            showUploadList={false}
          >
            <Button icon={<UploadOutlined />}>Upload Images</Button>
          </Upload>

          {uploadedImages.length > 0 && (
            <div style={{ marginTop: '8px' }}>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>
                Uploaded Images ({uploadedImages.length}):
              </div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))',
                gap: '8px',
                maxHeight: '200px',
                overflowY: 'auto',
                padding: '4px'
              }}>
                {uploadedImages.map((fileName, index) => (
                  <ImageThumbnail
                    key={index}
                    fileName={fileName}
                    onRemove={handleImageRemove}
                    size="medium"
                    showRemove={true}
                    showPreview={true}
                  />
                ))}
              </div>
            </div>
          )}
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default CreateSubtaskModal;