import React from 'react';
import { X, Sparkles, Terminal } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  const isBackend = toast.source === 'backend';
  
  return (
    <div className={`toast ${isBackend ? 'backend' : 'user'}`} id={`toast-${toast.id}`}>
      <div className="toast-icon">
        {isBackend ? <Terminal size={20} /> : <Sparkles size={20} />}
      </div>
      <div className="toast-content">
        <div className="toast-title">
          {isBackend ? 'System Direct Update' : 'Dashboard Status Update'}
        </div>
        <div className="toast-message">
          Dish <strong>&ldquo;{toast.dishName}&rdquo;</strong> is now{' '}
          <strong style={{ color: toast.isPublished ? 'var(--success)' : 'var(--danger)' }}>
            {toast.isPublished ? 'Published' : 'Unpublished'}
          </strong>.
        </div>
      </div>
      <button className="toast-close-btn" onClick={() => onClose(toast.id)} aria-label="Close notification">
        <X size={16} />
      </button>
    </div>
  );
}
