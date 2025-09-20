'use client';

import React, { useEffect, useState } from 'react';
import { Form, Input, Select, Modal, Button, Popconfirm, Upload, message } from 'antd';
import { DeleteOutlined, UploadOutlined } from '@ant-design/icons';
import ImageThumbnail from './ImageThumbnail';
import { SubTask } from '@/lib/taskData';

const { TextArea } = Input;
const { Option } = Select;

export interface EditSubtaskFormValues {
  title: string;
  description?: string;
  priority: string;
  status: string;
  dueDate?: string;
  assigneeId?: string;
  images?: string[];
}

interface EditSubtaskModalProps {
  open: boolean;
  onCancel: () => void;
  onSubmit: (values: EditSubtaskFormValues) => void;
  onDelete: () => void;
  subtask: SubTask | null;
  parentTaskTitle: string;
  users?: Array<{ id: string; name: string; email: string; avatar: string }>;
}

const EditSubtaskModal: React.FC<EditSubtaskModalProps> = ({
  open,
  onCancel,
  onSubmit,
  onDelete,
  subtask,
  parentTaskTitle,
  users = []
}) => {
  const [form] = Form.useForm();
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  useEffect(() => {
    if (subtask && open) {
      form.setFieldsValue({
        title: subtask.title,
        description: subtask.description,
        priority: subtask.priority,
        status: subtask.status,
        dueDate: subtask.dueDate ? subtask.dueDate.split('T')[0] : undefined,
        assigneeId: subtask.assignee?.id,
      });
      setUploadedImages(subtask.images || []);
    }
  }, [subtask, open, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const formattedValues = {
        ...values,
        dueDate: values.dueDate ? new Date(values.dueDate).toISOString() : undefined,
        images: uploadedImages,
      };
      onSubmit(formattedValues);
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
    const fileName = `images/${Date.now()}-${file.name}`;
    setUploadedImages(prev => [...prev, fileName]);
    message.success(`${file.name} uploaded successfully`);
    return false;
  };

  const handleImageRemove = (fileName: string) => {
    setUploadedImages(prev => prev.filter(img => img !== fileName));
  };

  const handleDelete = () => {
    onDelete();
    onCancel();
  };

  return (
    <Modal
      title={
        <div>
          <div>Edit Subtask</div>
          <div style={{ fontSize: '12px', color: '#666', fontWeight: 'normal' }}>
            Parent: {parentTaskTitle}
          </div>
        </div>
      }
      open={open}
      onCancel={handleCancel}
      width={550}
      footer={[
        <Popconfirm
          key="delete"
          title="Delete Subtask"
          description="Are you sure you want to delete this subtask?"
          onConfirm={handleDelete}
          okText="Yes"
          cancelText="No"
        >
          <Button danger icon={<DeleteOutlined />}>
            Delete
          </Button>
        </Popconfirm>,
        <Button key="back" onClick={handleCancel}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" onClick={handleSubmit}>
          Update Subtask
        </Button>,
      ]}
    >
      <Form
        form={form}
        layout="vertical"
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
                Attached Images ({uploadedImages.length}):
              </div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))',
                gap: '8px',
                maxHeight: '240px',
                overflowY: 'auto',
                padding: '4px',
                border: '1px solid #f0f0f0',
                borderRadius: '6px',
                backgroundColor: '#fafafa'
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
              <div style={{
                fontSize: '11px',
                color: '#999',
                marginTop: '4px',
                fontStyle: 'italic'
              }}>
                Click on thumbnails to preview • Click ✕ to remove
              </div>
            </div>
          )}
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditSubtaskModal;