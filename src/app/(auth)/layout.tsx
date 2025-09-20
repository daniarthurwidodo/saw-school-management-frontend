'use client';

import React from 'react';
import { ConfigProvider } from 'antd';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1890ff',
          borderRadius: 8,
          fontSize: 14,
        },
        components: {
          Button: {
            borderRadiusLG: 8,
            fontWeight: 500,
          },
          Input: {
            borderRadius: 6,
            paddingBlock: 8,
          },
          Card: {
            borderRadiusLG: 12,
          },
        },
      }}
    >
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}>
        {children}
      </div>
    </ConfigProvider>
  );
}