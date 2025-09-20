'use client';

import React, { useState, useEffect } from 'react';
import { Card, Form, Input, Button, Switch, Select, Divider, message, Avatar, Upload, Space, Typography, Spin } from 'antd';
import { UserOutlined, CameraOutlined, SaveOutlined, BellOutlined, SecurityScanOutlined, GlobalOutlined } from '@ant-design/icons';
import { SettingsData, NotificationSettings, SystemPreferences, fetchSettingsData } from '@/lib/settingsData';

const { Title, Text } = Typography;
const { Option } = Select;

interface ProfileFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bio: string;
  position: string;
  department: string;
}

export default function SettingsPage() {
  const [profileForm] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('profile');
  const [settingsData, setSettingsData] = useState<SettingsData | null>(null);

  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailNotifications: true,
    pushNotifications: false,
    taskReminders: true,
    weeklyReports: true,
    assignmentUpdates: true,
    gradePublished: true,
    meetingReminders: true,
    systemMaintenance: false
  });

  const [systemSettings, setSystemSettings] = useState<SystemPreferences>({
    language: 'en',
    timezone: 'UTC',
    theme: 'light',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12-hour',
    startPage: 'dashboard',
    itemsPerPage: 10,
    autoSave: true
  });

  useEffect(() => {
    const loadSettingsData = async () => {
      try {
        const data = await fetchSettingsData();
        setSettingsData(data);
        setNotifications(data.notifications);
        setSystemSettings(data.systemPreferences);

        // Set profile form initial values
        profileForm.setFieldsValue(data.profile);
      } catch (error) {
        message.error('Failed to load settings data');
      } finally {
        setDataLoading(false);
      }
    };

    loadSettingsData();
  }, [profileForm]);

  const handleProfileSave = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      message.success('Profile updated successfully!');
    } catch {
      message.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleNotificationChange = (key: keyof NotificationSettings, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
    message.success('Notification settings updated');
  };

  const handleSystemChange = (key: keyof SystemPreferences, value: string) => {
    setSystemSettings(prev => ({ ...prev, [key]: value }));
    message.success('System settings updated');
  };

  const tabItems = [
    { key: 'profile', label: 'Profile', icon: <UserOutlined /> },
    { key: 'notifications', label: 'Notifications', icon: <BellOutlined /> },
    { key: 'security', label: 'Security', icon: <SecurityScanOutlined /> },
    { key: 'system', label: 'System', icon: <GlobalOutlined /> }
  ];

  if (dataLoading) {
    return (
      <div style={{ padding: '24px', background: '#f5f5f5', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', background: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ marginBottom: '24px' }}>
        <Title level={2}>Settings</Title>
        <Text type="secondary">Manage your account preferences and system settings</Text>
      </div>

      <div style={{ display: 'flex', gap: '24px', maxWidth: '1200px' }}>
        {/* Sidebar Navigation */}
        <Card style={{ width: '280px', height: 'fit-content' }}>
          <div style={{ marginBottom: '16px' }}>
            <Title level={4}>Settings Menu</Title>
          </div>
          <div>
            {tabItems.map(item => (
              <div
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                style={{
                  padding: '12px 16px',
                  cursor: 'pointer',
                  borderRadius: '8px',
                  marginBottom: '4px',
                  background: activeTab === item.key ? '#1890ff' : 'transparent',
                  color: activeTab === item.key ? 'white' : '#666',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'all 0.2s'
                }}
              >
                {item.icon}
                {item.label}
              </div>
            ))}
          </div>
        </Card>

        {/* Main Content */}
        <div style={{ flex: 1 }}>
          {activeTab === 'profile' && (
            <Card>
              <Title level={3}>Profile Information</Title>
              <div style={{ display: 'flex', gap: '32px', marginBottom: '32px' }}>
                <div style={{ textAlign: 'center' }}>
                  <Avatar size={120} icon={<UserOutlined />} style={{ marginBottom: '16px' }} />
                  <Upload showUploadList={false}>
                    <Button icon={<CameraOutlined />}>Change Photo</Button>
                  </Upload>
                </div>
                <div style={{ flex: 1 }}>
                  <Form
                    form={profileForm}
                    layout="vertical"
                    onFinish={handleProfileSave}
                    initialValues={{
                      firstName: 'John',
                      lastName: 'Doe',
                      email: 'john.doe@sawschool.edu',
                      phone: '+1 (555) 123-4567',
                      bio: 'Experienced educator passionate about student success.',
                      position: 'Senior Teacher',
                      department: 'Mathematics'
                    }}
                  >
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <Form.Item name="firstName" label="First Name" style={{ flex: 1 }}>
                        <Input />
                      </Form.Item>
                      <Form.Item name="lastName" label="Last Name" style={{ flex: 1 }}>
                        <Input />
                      </Form.Item>
                    </div>
                    <Form.Item name="email" label="Email Address">
                      <Input />
                    </Form.Item>
                    <Form.Item name="phone" label="Phone Number">
                      <Input />
                    </Form.Item>
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <Form.Item name="position" label="Position" style={{ flex: 1 }}>
                        <Select>
                          {settingsData?.preferences.roles.map(role => (
                            <Option key={role.value} value={role.value}>{role.label}</Option>
                          ))}
                        </Select>
                      </Form.Item>
                      <Form.Item name="department" label="Department" style={{ flex: 1 }}>
                        <Select>
                          {settingsData?.preferences.departments.map(dept => (
                            <Option key={dept.value} value={dept.value}>{dept.label}</Option>
                          ))}
                        </Select>
                      </Form.Item>
                    </div>
                    <Form.Item name="bio" label="Bio">
                      <Input.TextArea rows={3} />
                    </Form.Item>
                    <Form.Item>
                      <Button type="primary" htmlType="submit" loading={loading} icon={<SaveOutlined />}>
                        Save Changes
                      </Button>
                    </Form.Item>
                  </Form>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card>
              <Title level={3}>Notification Preferences</Title>
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div>
                      <Text strong>Email Notifications</Text>
                      <br />
                      <Text type="secondary">Receive notifications via email</Text>
                    </div>
                    <Switch
                      checked={notifications.emailNotifications}
                      onChange={(checked) => handleNotificationChange('emailNotifications', checked)}
                    />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div>
                      <Text strong>Push Notifications</Text>
                      <br />
                      <Text type="secondary">Receive browser push notifications</Text>
                    </div>
                    <Switch
                      checked={notifications.pushNotifications}
                      onChange={(checked) => handleNotificationChange('pushNotifications', checked)}
                    />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div>
                      <Text strong>Task Reminders</Text>
                      <br />
                      <Text type="secondary">Get reminded about upcoming deadlines</Text>
                    </div>
                    <Switch
                      checked={notifications.taskReminders}
                      onChange={(checked) => handleNotificationChange('taskReminders', checked)}
                    />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div>
                      <Text strong>Weekly Reports</Text>
                      <br />
                      <Text type="secondary">Receive weekly activity summaries</Text>
                    </div>
                    <Switch
                      checked={notifications.weeklyReports}
                      onChange={(checked) => handleNotificationChange('weeklyReports', checked)}
                    />
                  </div>
                </div>
              </Space>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card>
              <Title level={3}>Security Settings</Title>
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <div>
                  <Title level={4}>Change Password</Title>
                  <Form layout="vertical" style={{ maxWidth: '400px' }}>
                    <Form.Item label="Current Password" name="currentPassword">
                      <Input.Password />
                    </Form.Item>
                    <Form.Item label="New Password" name="newPassword">
                      <Input.Password />
                    </Form.Item>
                    <Form.Item label="Confirm New Password" name="confirmPassword">
                      <Input.Password />
                    </Form.Item>
                    <Form.Item>
                      <Button type="primary">Update Password</Button>
                    </Form.Item>
                  </Form>
                </div>

                <Divider />

                <div>
                  <Title level={4}>Two-Factor Authentication</Title>
                  <Text type="secondary">Add an extra layer of security to your account</Text>
                  <br />
                  <Button style={{ marginTop: '12px' }}>Enable 2FA</Button>
                </div>

                <Divider />

                <div>
                  <Title level={4}>Login Sessions</Title>
                  <Text type="secondary">Manage your active login sessions</Text>
                  <br />
                  <Button danger style={{ marginTop: '12px' }}>Sign Out All Devices</Button>
                </div>
              </Space>
            </Card>
          )}

          {activeTab === 'system' && (
            <Card>
              <Title level={3}>System Preferences</Title>
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Text strong>Language</Text>
                    <br />
                    <Text type="secondary">Choose your preferred language</Text>
                  </div>
                  <Select
                    value={systemSettings.language}
                    onChange={(value) => handleSystemChange('language', value)}
                    style={{ width: 200 }}
                  >
                    {settingsData?.preferences.languages.map(lang => (
                      <Option key={lang.value} value={lang.value}>{lang.label}</Option>
                    ))}
                  </Select>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Text strong>Timezone</Text>
                    <br />
                    <Text type="secondary">Select your timezone</Text>
                  </div>
                  <Select
                    value={systemSettings.timezone}
                    onChange={(value) => handleSystemChange('timezone', value)}
                    style={{ width: 200 }}
                  >
                    {settingsData?.preferences.timezones.map(tz => (
                      <Option key={tz.value} value={tz.value}>{tz.label}</Option>
                    ))}
                  </Select>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Text strong>Theme</Text>
                    <br />
                    <Text type="secondary">Choose your preferred theme</Text>
                  </div>
                  <Select
                    value={systemSettings.theme}
                    onChange={(value) => handleSystemChange('theme', value)}
                    style={{ width: 200 }}
                  >
                    {settingsData?.preferences.themes.map(theme => (
                      <Option key={theme.value} value={theme.value}>{theme.label}</Option>
                    ))}
                  </Select>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Text strong>Date Format</Text>
                    <br />
                    <Text type="secondary">How dates should be displayed</Text>
                  </div>
                  <Select
                    value={systemSettings.dateFormat}
                    onChange={(value) => handleSystemChange('dateFormat', value)}
                    style={{ width: 200 }}
                  >
                    {settingsData?.preferences.dateFormats.map(format => (
                      <Option key={format.value} value={format.value}>{format.label}</Option>
                    ))}
                  </Select>
                </div>
              </Space>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}