import React from 'react';
import './EmptyState.css';

interface Props {
  message: string;
  icon?: string;
}

const EmptyState: React.FC<Props> = ({ message, icon = '📋' }) => {
  return (
    <div className="empty-state">
      <span className="empty-icon">{icon}</span>
      <p>{message}</p>
    </div>
  );
};

export default EmptyState;
