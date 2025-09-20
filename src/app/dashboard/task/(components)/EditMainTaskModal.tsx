'use client';

import React, { useEffect } from 'react';
import { Form, Input, Select, Modal, Button, List, Tag, Space } from 'antd';
import { PlusOutlined, EditOutlined } from '@ant-design/icons';
import { KanbanCard } from '@/lib/taskData';
import ImageThumbnail from './ImageThumbnail';

const { TextArea } = Input;
const { Option } = Select;

export interface EditMainTaskFormValues {
  title: string;
  description?: string;
  priority: string;
  status: string;
  dueDate?: string;
  assigneeId?: string;
}

interface EditMainTaskModalProps {
  open: boolean;
  onCancel: () => void;
  onSubmit: (values: EditMainTaskFormValues) => void;
  onCreateSubtask: () => void;
  onEditSubtask: (subtaskId: string) => void;
  task: KanbanCard | null;
  users?: Array<{ id: string; name: string; email: string; avatar: string }>;
}

const EditMainTaskModal: React.FC<EditMainTaskModalProps> = ({
  open,
  onCancel,
  onSubmit,
  onCreateSubtask,
  onEditSubtask,
  task,
  users = []
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (task && open) {
      form.setFieldsValue({
        title: task.title,
        description: task.description,
        priority: task.priority,
        status: mapStatusToSelectValue(task),
        dueDate: task.dueDate ? task.dueDate.split('T')[0] : undefined,
        assigneeId: task.assignee?.id,
      });
    }
  }, [task, open, form]);

  const mapStatusToSelectValue = (task: KanbanCard): string => {
    // Map the current lane status back to form values
    const statusMap: Record<string, string> = {
      'todo': 'todo',
      'in-progress': 'in-progress',
      'review': 'review',
      'completed': 'completed'
    };
    return statusMap[task.id] || 'todo';
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const formattedValues = {
        ...values,
        dueDate: values.dueDate ? new Date(values.dueDate).toISOString() : undefined,
      };
      onSubmit(formattedValues);
      onCancel();
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'green';
      case 'in-progress': return 'blue';
      case 'review': return 'orange';
      default: return 'default';
    }
  };

  return (
    <Modal
      title="Edit Task"
      open={open}
      onCancel={handleCancel}
      width={700}
      footer={[
        <Button key="back" onClick={handleCancel}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" onClick={handleSubmit}>
          Update Task
        </Button>,
      ]}
    >
      <Form
        form={form}
        layout="vertical"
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

        {task?.subtasks && task.subtasks.length > 0 && (
          <Form.Item label="Subtasks">
            <div style={{
              border: '1px solid #d9d9d9',
              borderRadius: '8px',
              padding: '12px',
              backgroundColor: '#fafafa'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '12px',
                paddingBottom: '8px',
                borderBottom: '1px solid #e8e8e8'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '14px' }}>
                    Subtasks ({task.subtasks.filter(st => st.status === 'completed').length}/{task.subtasks.length} completed)
                  </span>
                  <span style={{ fontSize: '12px', color: '#666' }}>
                    {task.subtasks.reduce((total, st) => total + (st.images?.length || 0), 0)} total images attached
                  </span>
                </div>
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  size="small"
                  onClick={onCreateSubtask}
                >
                  Add Subtask
                </Button>
              </div>
              <List
                size="small"
                dataSource={task.subtasks}
                split={false}
                style={{ backgroundColor: 'transparent' }}
                renderItem={(subtask) => (
                  <List.Item
                    style={{
                      padding: '12px',
                      border: '1px solid #f0f0f0',
                      borderRadius: '6px',
                      marginBottom: '8px',
                      backgroundColor: '#fafafa'
                    }}
                    actions={[
                      <Button
                        key="edit"
                        type="text"
                        icon={<EditOutlined />}
                        size="small"
                        onClick={() => onEditSubtask(subtask.id)}
                        title="Edit Subtask"
                      />
                    ]}
                  >
                    <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
                      {/* Left side: Thumbnails */}
                      {subtask.images && subtask.images.length > 0 && (
                        <div style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          minWidth: '60px'
                        }}>
                          <div style={{
                            display: 'grid',
                            gridTemplateColumns: subtask.images.length === 1 ? '1fr' : 'repeat(2, 1fr)',
                            gap: '4px',
                            marginBottom: '4px'
                          }}>
                            {subtask.images.slice(0, 4).map((fileName, index) => (
                              <ImageThumbnail
                                key={index}
                                fileName={fileName}
                                size="small"
                                showRemove={false}
                                showPreview={true}
                              />
                            ))}
                          </div>
                          {subtask.images.length > 4 && (
                            <div style={{
                              fontSize: '10px',
                              color: '#666',
                              textAlign: 'center'
                            }}>
                              +{subtask.images.length - 4} more
                            </div>
                          )}
                        </div>
                      )}

                      {/* Right side: Content */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <List.Item.Meta
                          title={
                            <div style={{ marginBottom: '4px' }}>
                              <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
                                {subtask.title}
                              </div>
                              <Space size="small">
                                <Tag color={getStatusColor(subtask.status)}>
                                  {subtask.status}
                                </Tag>
                                {subtask.priority && (
                                  <Tag color={subtask.priority === 'high' ? 'red' : subtask.priority === 'medium' ? 'orange' : 'green'}>
                                    {subtask.priority}
                                  </Tag>
                                )}
                                {subtask.images && subtask.images.length > 0 && (
                                  <Tag color="blue">
                                    {subtask.images.length} image{subtask.images.length > 1 ? 's' : ''}
                                  </Tag>
                                )}
                              </Space>
                            </div>
                          }
                          description={
                            <div style={{ fontSize: '12px', color: '#666' }}>
                              {subtask.description}
                              {subtask.assignee && (
                                <div style={{ marginTop: '4px', fontSize: '11px' }}>
                                  <strong>Assigned to:</strong> {subtask.assignee.name}
                                </div>
                              )}
                              {subtask.dueDate && (
                                <div style={{ fontSize: '11px', color: '#999' }}>
                                  <strong>Due:</strong> {new Date(subtask.dueDate).toLocaleDateString()}
                                </div>
                              )}
                            </div>
                          }
                        />
                      </div>
                    </div>
                  </List.Item>
                )}
              />
            </div>
          </Form.Item>
        )}

        {(!task?.subtasks || task.subtasks.length === 0) && (
          <Form.Item>
            <Button
              type="dashed"
              icon={<PlusOutlined />}
              onClick={onCreateSubtask}
              style={{ width: '100%' }}
            >
              Add First Subtask
            </Button>
          </Form.Item>
        )}
      </Form>
    </Modal>
  );
};

export default EditMainTaskModal;