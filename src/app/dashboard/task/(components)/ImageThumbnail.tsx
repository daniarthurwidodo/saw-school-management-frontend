'use client';

import React, { useState } from 'react';
import { Button, Modal } from 'antd';
import { DeleteOutlined, EyeOutlined, FileImageOutlined } from '@ant-design/icons';

interface ImageThumbnailProps {
  fileName: string;
  onRemove?: (fileName: string) => void;
  size?: 'small' | 'medium' | 'large';
  showRemove?: boolean;
  showPreview?: boolean;
}

const ImageThumbnail: React.FC<ImageThumbnailProps> = ({
  fileName,
  onRemove,
  size = 'medium',
  showRemove = true,
  showPreview = true
}) => {
  const [previewVisible, setPreviewVisible] = useState(false);

  const sizeConfig = {
    small: { width: 40, height: 40, iconSize: 16 },
    medium: { width: 60, height: 60, iconSize: 20 },
    large: { width: 80, height: 80, iconSize: 24 }
  };

  const config = sizeConfig[size];
  const displayName = fileName.split('/').pop() || fileName;
  const isRealImage = fileName.startsWith('/images/') || fileName.startsWith('images/');

  return (
    <>
      <div
        style={{
          position: 'relative',
          width: config.width,
          height: config.height,
          border: '1px solid #d9d9d9',
          borderRadius: '6px',
          overflow: 'hidden',
          backgroundColor: '#fafafa',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: showPreview ? 'pointer' : 'default'
        }}
        onClick={showPreview ? () => setPreviewVisible(true) : undefined}
      >
        {/* Thumbnail Content */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '4px',
          textAlign: 'center'
        }}>
          <FileImageOutlined style={{
            fontSize: config.iconSize,
            color: '#8c8c8c',
            marginBottom: '2px'
          }} />
          <div style={{
            fontSize: '10px',
            color: '#666',
            lineHeight: '1.2',
            wordBreak: 'break-all',
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical'
          }}>
            {displayName.length > 12 ? `${displayName.substring(0, 12)}...` : displayName}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{
          position: 'absolute',
          top: '2px',
          right: '2px',
          display: 'flex',
          gap: '2px'
        }}>
          {showPreview && (
            <Button
              type="text"
              size="small"
              icon={<EyeOutlined />}
              style={{
                width: '16px',
                height: '16px',
                fontSize: '8px',
                backgroundColor: 'rgba(0,0,0,0.5)',
                color: 'white',
                border: 'none',
                padding: 0,
                minWidth: '16px'
              }}
              onClick={(e) => {
                e.stopPropagation();
                setPreviewVisible(true);
              }}
            />
          )}
          {showRemove && onRemove && (
            <Button
              type="text"
              size="small"
              icon={<DeleteOutlined />}
              style={{
                width: '16px',
                height: '16px',
                fontSize: '8px',
                backgroundColor: 'rgba(255,0,0,0.8)',
                color: 'white',
                border: 'none',
                padding: 0,
                minWidth: '16px'
              }}
              onClick={(e) => {
                e.stopPropagation();
                onRemove(fileName);
              }}
            />
          )}
        </div>

        {/* File type indicator */}
        <div style={{
          position: 'absolute',
          bottom: '2px',
          left: '2px',
          fontSize: '8px',
          color: '#999',
          backgroundColor: 'rgba(255,255,255,0.8)',
          padding: '1px 3px',
          borderRadius: '2px'
        }}>
          IMG
        </div>
      </div>

      {/* Preview Modal */}
      <Modal
        open={previewVisible}
        title={`Preview: ${displayName}`}
        onCancel={() => setPreviewVisible(false)}
        footer={[
          <Button key="close" onClick={() => setPreviewVisible(false)}>
            Close
          </Button>
        ]}
        width={600}
      >
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '20px'
        }}>
          {isRealImage ? (
            <div style={{
              width: '100%',
              height: '300px',
              backgroundColor: '#f5f5f5',
              border: '2px dashed #d9d9d9',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '8px'
            }}>
              <FileImageOutlined style={{ fontSize: '48px', color: '#bfbfbf', marginBottom: '12px' }} />
              <div style={{ color: '#666', textAlign: 'center' }}>
                <div style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '4px' }}>
                  Image Preview Placeholder
                </div>
                <div style={{ fontSize: '12px' }}>
                  {displayName}
                </div>
                <div style={{ fontSize: '10px', marginTop: '8px', fontStyle: 'italic' }}>
                  In a real application, this would show the actual image
                </div>
              </div>
            </div>
          ) : (
            <div style={{
              width: '100%',
              height: '200px',
              backgroundColor: '#f9f9f9',
              border: '1px solid #d9d9d9',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '8px'
            }}>
              <FileImageOutlined style={{ fontSize: '36px', color: '#bfbfbf', marginBottom: '8px' }} />
              <div style={{ fontSize: '14px', color: '#666' }}>{displayName}</div>
              <div style={{ fontSize: '10px', color: '#999', marginTop: '4px' }}>
                File uploaded successfully
              </div>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
};

export default ImageThumbnail;