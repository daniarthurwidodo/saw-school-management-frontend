'use client';

import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Upload, Space, Input, Select, Modal, Form, message, Typography, Tag, Dropdown, Progress, Spin } from 'antd';
import { UploadOutlined, DownloadOutlined, EditOutlined, DeleteOutlined, SearchOutlined, MoreOutlined, EyeOutlined, ShareAltOutlined, FolderOutlined } from '@ant-design/icons';
import { Document, DocumentsData, fetchDocumentsData } from '@/lib/documentsData';

const { Title, Text } = Typography;
const { Option } = Select;

interface DocumentFormValues {
  name: string;
  category: string;
  status: string;
  tags: string[];
  description: string;
}

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [documentsData, setDocumentsData] = useState<DocumentsData | null>(null);
  const [loading, setLoading] = useState(true);

  const [filteredDocuments, setFilteredDocuments] = useState<Document[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingDocument, setEditingDocument] = useState<Document | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const loadDocumentsData = async () => {
      try {
        const data = await fetchDocumentsData();
        setDocumentsData(data);
        setDocuments(data.documents);
        setFilteredDocuments(data.documents);
      } catch (error) {
        message.error('Failed to load documents data');
      } finally {
        setLoading(false);
      }
    };

    loadDocumentsData();
  }, []);

  const handleSearch = (value: string) => {
    setSearchText(value);
    filterDocuments(value, filterCategory, filterStatus);
  };

  const handleCategoryFilter = (value: string) => {
    setFilterCategory(value);
    filterDocuments(searchText, value, filterStatus);
  };

  const handleStatusFilter = (value: string) => {
    setFilterStatus(value);
    filterDocuments(searchText, filterCategory, value);
  };

  const filterDocuments = (search: string, category: string, status: string) => {
    let filtered = documents;

    if (search) {
      filtered = filtered.filter(doc =>
        doc.name.toLowerCase().includes(search.toLowerCase()) ||
        doc.uploadedBy.toLowerCase().includes(search.toLowerCase()) ||
        doc.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
      );
    }

    if (category) {
      filtered = filtered.filter(doc => doc.category === category);
    }

    if (status) {
      filtered = filtered.filter(doc => doc.status === status);
    }

    setFilteredDocuments(filtered);
  };

  const showModal = (document?: Document) => {
    setEditingDocument(document || null);
    if (document) {
      form.setFieldsValue(document);
    } else {
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setEditingDocument(null);
    form.resetFields();
  };

  const handleSubmit = async (values: DocumentFormValues) => {
    try {
      if (editingDocument) {
        const updatedDocuments = documents.map(doc =>
          doc.id === editingDocument.id ? {
            ...doc,
            ...values,
            status: values.status as 'public' | 'private' | 'shared',
            lastModified: new Date().toISOString().split('T')[0]
          } : doc
        );
        setDocuments(updatedDocuments);
        setFilteredDocuments(updatedDocuments);
        message.success('Document updated successfully!');
      }
      handleCancel();
    } catch {
      message.error('Failed to save document');
    }
  };

  const handleDelete = (documentId: string) => {
    Modal.confirm({
      title: 'Delete Document',
      content: 'Are you sure you want to delete this document? This action cannot be undone.',
      okText: 'Delete',
      okType: 'danger',
      onOk: () => {
        const updatedDocuments = documents.filter(doc => doc.id !== documentId);
        setDocuments(updatedDocuments);
        setFilteredDocuments(updatedDocuments);
        message.success('Document deleted successfully!');
      }
    });
  };

  const handleUpload = (info: { file: { status?: string; name: string; size?: number; percent?: number } }) => {
    const { status } = info.file;

    if (status === 'uploading') {
      setUploading(true);
      setUploadProgress(info.file.percent || 0);
    }

    if (status === 'done') {
      setUploading(false);
      setUploadProgress(0);

      const newDocument: Document = {
        id: Date.now().toString(),
        name: info.file.name,
        type: info.file.name.split('.').pop()?.toUpperCase() || 'FILE',
        category: 'General',
        size: `${((info.file.size || 0) / (1024 * 1024)).toFixed(1)} MB`,
        uploadedBy: 'Current User',
        uploadDate: new Date().toISOString().split('T')[0],
        lastModified: new Date().toISOString().split('T')[0],
        status: 'private',
        downloads: 0,
        tags: ['new']
      };

      const updatedDocuments = [...documents, newDocument];
      setDocuments(updatedDocuments);
      setFilteredDocuments(updatedDocuments);
      message.success(`${info.file.name} uploaded successfully!`);
    }

    if (status === 'error') {
      setUploading(false);
      setUploadProgress(0);
      message.error(`${info.file.name} upload failed.`);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'public': return 'green';
      case 'private': return 'red';
      case 'shared': return 'blue';
      default: return 'default';
    }
  };

  const getFileIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'pdf': return '📄';
      case 'word': case 'docx': return '📝';
      case 'excel': case 'xlsx': return '📊';
      case 'image': case 'jpg': case 'png': return '🖼️';
      default: return '📁';
    }
  };

  const columns = [
    {
      title: 'Document',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: Document) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '24px' }}>{getFileIcon(record.type)}</span>
          <div>
            <div style={{ fontWeight: 'bold' }}>{name}</div>
            <div style={{ fontSize: '12px', color: '#666' }}>
              {record.type} • {record.size}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (category: string) => (
        <Tag icon={<FolderOutlined />}>{category}</Tag>
      ),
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
      title: 'Uploaded By',
      dataIndex: 'uploadedBy',
      key: 'uploadedBy',
    },
    {
      title: 'Upload Date',
      dataIndex: 'uploadDate',
      key: 'uploadDate',
      render: (date: string) => new Date(date).toLocaleDateString(),
    },
    {
      title: 'Downloads',
      dataIndex: 'downloads',
      key: 'downloads',
      render: (downloads: number) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <DownloadOutlined />
          {downloads}
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, record: Document) => (
        <Dropdown
          menu={{
            items: [
              {
                key: 'view',
                label: 'View Document',
                icon: <EyeOutlined />,
                onClick: () => message.info('View feature coming soon'),
              },
              {
                key: 'download',
                label: 'Download',
                icon: <DownloadOutlined />,
                onClick: () => message.success('Download started'),
              },
              {
                key: 'share',
                label: 'Share',
                icon: <ShareAltOutlined />,
                onClick: () => message.info('Share feature coming soon'),
              },
              {
                key: 'edit',
                label: 'Edit Properties',
                icon: <EditOutlined />,
                onClick: () => showModal(record),
              },
              {
                type: 'divider',
              },
              {
                key: 'delete',
                label: 'Delete Document',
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
        <Title level={2}>Document Management</Title>
        <Text type="secondary">Upload, organize, and manage school documents</Text>
      </div>

      {/* Upload Progress */}
      {uploading && (
        <Card style={{ marginBottom: '16px' }}>
          <Text>Uploading...</Text>
          <Progress percent={uploadProgress} status="active" />
        </Card>
      )}

      <Card>
        {/* Filters and Actions */}
        <div style={{ marginBottom: '16px', display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <Space>
            <Input
              placeholder="Search documents..."
              prefix={<SearchOutlined />}
              style={{ width: 250 }}
              value={searchText}
              onChange={(e) => handleSearch(e.target.value)}
            />
            <Select
              placeholder="Filter by category"
              style={{ width: 150 }}
              allowClear
              value={filterCategory || undefined}
              onChange={handleCategoryFilter}
            >
              {documentsData?.categories.map(category => (
                <Option key={category} value={category}>{category}</Option>
              ))}
            </Select>
            <Select
              placeholder="Filter by status"
              style={{ width: 150 }}
              allowClear
              value={filterStatus || undefined}
              onChange={handleStatusFilter}
            >
              {documentsData?.statuses.map(status => (
                <Option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Option>
              ))}
            </Select>
          </Space>
          <Upload
            showUploadList={false}
            onChange={handleUpload}
            beforeUpload={() => false}
            multiple
          >
            <Button type="primary" icon={<UploadOutlined />}>
              Upload Documents
            </Button>
          </Upload>
        </div>

        {/* Documents Table */}
        <div style={{ overflowX: 'auto' }}>
          <Table
            columns={columns}
            dataSource={filteredDocuments}
            rowKey="id"
            scroll={{ x: 'max-content' }}
            pagination={{
              total: filteredDocuments.length,
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} documents`,
            }}
          />
        </div>
      </Card>

      {/* Edit Document Modal */}
      <Modal
        title="Edit Document Properties"
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            name="name"
            label="Document Name"
            rules={[{ required: true, message: 'Please enter document name' }]}
          >
            <Input placeholder="Enter document name" />
          </Form.Item>

          <div style={{ display: 'flex', gap: '16px' }}>
            <Form.Item
              name="category"
              label="Category"
              style={{ flex: 1 }}
              rules={[{ required: true, message: 'Please select category' }]}
            >
              <Select placeholder="Select category">
                {documentsData?.categories.map(category => (
                  <Option key={category} value={category}>{category}</Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              name="status"
              label="Access Level"
              style={{ flex: 1 }}
              rules={[{ required: true, message: 'Please select access level' }]}
            >
              <Select placeholder="Select access level">
                {documentsData?.statuses.map(status => (
                  <Option key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </div>

          <Form.Item
            name="tags"
            label="Tags"
          >
            <Select
              mode="tags"
              placeholder="Add tags..."
              style={{ width: '100%' }}
            />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
          >
            <Input.TextArea rows={3} placeholder="Enter document description..." />
          </Form.Item>

          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
            <Button onClick={handleCancel}>Cancel</Button>
            <Button type="primary" htmlType="submit">
              Update Document
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
}