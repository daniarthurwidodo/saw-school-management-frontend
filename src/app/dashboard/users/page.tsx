'use client';

import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Avatar, Tag, Space, Input, Select, Modal, Form, message, Typography, Dropdown, Spin } from 'antd';
import { UserOutlined, PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, MoreOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import { User, UsersData, fetchUsersData } from '@/lib/usersData';

const { Title, Text } = Typography;
const { Option } = Select;

interface UserFormValues {
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  status: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [usersData, setUsersData] = useState<UsersData | null>(null);
  const [loading, setLoading] = useState(true);

  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [filterRole, setFilterRole] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('');

  useEffect(() => {
    const loadUsersData = async () => {
      try {
        const data = await fetchUsersData();
        setUsersData(data);
        setUsers(data.users);
        setFilteredUsers(data.users);
      } catch (error) {
        message.error('Failed to load users data');
      } finally {
        setLoading(false);
      }
    };

    loadUsersData();
  }, []);

  const handleSearch = (value: string) => {
    setSearchText(value);
    filterUsers(value, filterRole, filterStatus);
  };

  const handleRoleFilter = (value: string) => {
    setFilterRole(value);
    filterUsers(searchText, value, filterStatus);
  };

  const handleStatusFilter = (value: string) => {
    setFilterStatus(value);
    filterUsers(searchText, filterRole, value);
  };

  const filterUsers = (search: string, role: string, status: string) => {
    let filtered = users;

    if (search) {
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()) ||
        user.department.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (role) {
      filtered = filtered.filter(user => user.role === role);
    }

    if (status) {
      filtered = filtered.filter(user => user.status === status);
    }

    setFilteredUsers(filtered);
  };

  const showModal = (user?: User) => {
    setEditingUser(user || null);
    if (user) {
      form.setFieldsValue(user);
    } else {
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setEditingUser(null);
    form.resetFields();
  };

  const handleSubmit = async (values: UserFormValues) => {
    try {
      if (editingUser) {
        // Update existing user
        const updatedUsers = users.map(user =>
          user.id === editingUser.id ? {
            ...user,
            ...values,
            status: values.status as 'active' | 'inactive' | 'pending'
          } : user
        );
        setUsers(updatedUsers);
        setFilteredUsers(updatedUsers);
        message.success('User updated successfully!');
      } else {
        // Create new user
        const newUser: User = {
          id: Date.now().toString(),
          ...values,
          joinDate: new Date().toISOString().split('T')[0],
          lastLogin: 'Never',
          status: values.status as 'active' | 'inactive' | 'pending'
        };
        const updatedUsers = [...users, newUser];
        setUsers(updatedUsers);
        setFilteredUsers(updatedUsers);
        message.success('User created successfully!');
      }
      handleCancel();
    } catch {
      message.error('Failed to save user');
    }
  };

  const handleDelete = (userId: string) => {
    Modal.confirm({
      title: 'Delete User',
      content: 'Are you sure you want to delete this user?',
      okText: 'Delete',
      okType: 'danger',
      onOk: () => {
        const updatedUsers = users.filter(user => user.id !== userId);
        setUsers(updatedUsers);
        setFilteredUsers(updatedUsers);
        message.success('User deleted successfully!');
      }
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'green';
      case 'inactive': return 'red';
      case 'pending': return 'orange';
      default: return 'default';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Principal': return 'purple';
      case 'Administrator': return 'blue';
      case 'Teacher': return 'cyan';
      case 'Student': return 'green';
      default: return 'default';
    }
  };

  const columns = [
    {
      title: 'User',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: User) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Avatar size={40} icon={<UserOutlined />} />
          <div>
            <div style={{ fontWeight: 'bold' }}>{name}</div>
            <div style={{ fontSize: '12px', color: '#666' }}>{record.email}</div>
          </div>
        </div>
      ),
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => (
        <Tag color={getRoleColor(role)}>{role}</Tag>
      ),
    },
    {
      title: 'Department',
      dataIndex: 'department',
      key: 'department',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>{status.charAt(0).toUpperCase() + status.slice(1)}</Tag>
      ),
    },
    {
      title: 'Last Login',
      dataIndex: 'lastLogin',
      key: 'lastLogin',
      render: (date: string) => (
        <Text type={date === 'Never' ? 'secondary' : undefined}>
          {date === 'Never' ? 'Never' : new Date(date).toLocaleDateString()}
        </Text>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, record: User) => (
        <Dropdown
          menu={{
            items: [
              {
                key: 'edit',
                label: 'Edit User',
                icon: <EditOutlined />,
                onClick: () => showModal(record),
              },
              {
                key: 'email',
                label: 'Send Email',
                icon: <MailOutlined />,
                onClick: () => message.info('Email feature coming soon'),
              },
              {
                key: 'call',
                label: 'Call User',
                icon: <PhoneOutlined />,
                onClick: () => message.info('Call feature coming soon'),
              },
              {
                type: 'divider',
              },
              {
                key: 'delete',
                label: 'Delete User',
                icon: <DeleteOutlined />,
                danger: true,
                onClick: () => handleDelete(record.id),
              },
            ],
          }}
          trigger={['click']}
        >
          <Button type="text" icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  if (loading) {
    return (
      <div style={{ padding: '24px', background: '#f5f5f5', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', background: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ marginBottom: '24px' }}>
        <Title level={2}>Users Management</Title>
        <Text type="secondary">Manage users, roles, and permissions</Text>
      </div>

      <Card>
        {/* Filters and Search */}
        <div style={{ marginBottom: '16px', display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <Space>
            <Input
              placeholder="Search users..."
              prefix={<SearchOutlined />}
              style={{ width: 250 }}
              value={searchText}
              onChange={(e) => handleSearch(e.target.value)}
            />
            <Select
              placeholder="Filter by role"
              style={{ width: 150 }}
              allowClear
              value={filterRole || undefined}
              onChange={handleRoleFilter}
            >
              {usersData?.roles.map(role => (
                <Option key={role} value={role}>{role}</Option>
              ))}
            </Select>
            <Select
              placeholder="Filter by status"
              style={{ width: 150 }}
              allowClear
              value={filterStatus || undefined}
              onChange={handleStatusFilter}
            >
              {usersData?.statuses.map(status => (
                <Option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Option>
              ))}
            </Select>
          </Space>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => showModal()}>
            Add New User
          </Button>
        </div>

        {/* Users Table */}
        <div style={{ overflowX: 'auto' }}>
          <Table
            columns={columns}
            dataSource={filteredUsers}
            rowKey="id"
            scroll={{ x: 'max-content' }}
            pagination={{
              total: filteredUsers.length,
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} users`,
            }}
          />
        </div>
      </Card>

      {/* Add/Edit User Modal */}
      <Modal
        title={editingUser ? 'Edit User' : 'Add New User'}
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            status: 'active',
            role: 'Student'
          }}
        >
          <Form.Item
            name="name"
            label="Full Name"
            rules={[{ required: true, message: 'Please enter full name' }]}
          >
            <Input placeholder="Enter full name" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email Address"
            rules={[
              { required: true, message: 'Please enter email address' },
              { type: 'email', message: 'Please enter a valid email' }
            ]}
          >
            <Input placeholder="Enter email address" />
          </Form.Item>

          <Form.Item
            name="phone"
            label="Phone Number"
            rules={[{ required: true, message: 'Please enter phone number' }]}
          >
            <Input placeholder="Enter phone number" />
          </Form.Item>

          <div style={{ display: 'flex', gap: '16px' }}>
            <Form.Item
              name="role"
              label="Role"
              style={{ flex: 1 }}
              rules={[{ required: true, message: 'Please select role' }]}
            >
              <Select placeholder="Select role">
                {usersData?.roles.map(role => (
                  <Option key={role} value={role}>{role}</Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              name="department"
              label="Department"
              style={{ flex: 1 }}
              rules={[{ required: true, message: 'Please enter department' }]}
            >
              <Input placeholder="Enter department" />
            </Form.Item>
          </div>

          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: 'Please select status' }]}
          >
            <Select placeholder="Select status">
              {usersData?.statuses.map(status => (
                <Option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
            <Button onClick={handleCancel}>Cancel</Button>
            <Button type="primary" htmlType="submit">
              {editingUser ? 'Update User' : 'Create User'}
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
}