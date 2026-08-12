import React from 'react';
import { useTasks } from '../context/TaskContext';
import { Bell, CheckCircle, AlertTriangle, Info, X } from 'lucide-react';

export const Toast = () => {
  const { toastNotification } = useTasks();

  if (!toastNotification) return null;

  const { message, type } = toastNotification;

  const getIcon = () => {
    switch (type) {
      case 'success': return <CheckCircle size={18} style={{ color: '#10b981' }} />;
      case 'warning': return <AlertTriangle size={18} style={{ color: '#f59e0b' }} />;
      case 'error': return <X size={18} style={{ color: '#ef4444' }} />;
      default: return <Info size={18} style={{ color: '#6366f1' }} />;
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 18px',
      background: 'rgba(17, 24, 39, 0.95)',
      backdropFilter: 'blur(16px)',
      border: '1px solid rgba(255, 255, 255, 0.12)',
      boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      borderRadius: '12px',
      color: '#ffffff',
      fontSize: '14px',
      fontWeight: '500',
      animation: 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      maxWidth: '380px'
    }}>
      {getIcon()}
      <span style={{ flex: 1 }}>{message}</span>
    </div>
  );
};

export default Toast;
