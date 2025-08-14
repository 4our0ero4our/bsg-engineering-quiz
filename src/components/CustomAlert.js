"use client";

import { useEffect } from "react";

export default function CustomAlert({
  isOpen,
  onClose,
  title,
  message,
  type = "info",
  showConfirm = false,
  onConfirm = null,
  confirmText = "OK",
  cancelText = "Cancel",
}) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (onConfirm) onConfirm();
    onClose();
  };

  const handleCancel = () => {
    onClose();
  };

  return (
    <div className="alert-overlay">
      <div className="alert-backdrop" onClick={onClose}></div>
      <div className={`alert-modal ${type}`}>
        <div className="alert-header">
          <div className={`alert-icon ${type}`}>
            {type === "success" && "✅"}
            {type === "error" && "❌"}
            {type === "warning" && "⚠️"}
            {type === "info" && "ℹ️"}
          </div>
          <h3 className="alert-title">{title}</h3>
          <button className="alert-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="alert-content">
          <p className="alert-message">{message}</p>
        </div>

        <div className="alert-actions">
          {showConfirm ? (
            <>
              <button className="alert-btn cancel" onClick={handleCancel}>
                {cancelText}
              </button>
              <button className="alert-btn confirm" onClick={handleConfirm}>
                {confirmText}
              </button>
            </>
          ) : (
            <button className="alert-btn confirm" onClick={onClose}>
              {confirmText}
            </button>
          )}
        </div>
      </div>

      <style jsx>{`
        .alert-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }

        .alert-backdrop {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
        }

        .alert-modal {
          position: relative;
          background: white;
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-heavy);
          max-width: 400px;
          width: 100%;
          animation: alertSlideIn 0.3s ease-out;
        }

        .alert-modal.success {
          border-left: 4px solid #10b981;
        }

        .alert-modal.error {
          border-left: 4px solid #ef4444;
        }

        .alert-modal.warning {
          border-left: 4px solid #f59e0b;
        }

        .alert-modal.info {
          border-left: 4px solid #3b82f6;
        }

        .alert-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.5rem 1.5rem 0;
        }

        .alert-icon {
          font-size: 1.5rem;
          width: 2.5rem;
          height: 2.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
        }

        .alert-icon.success {
          background: #d1fae5;
          color: #065f46;
        }

        .alert-icon.error {
          background: #fee2e2;
          color: #991b1b;
        }

        .alert-icon.warning {
          background: #fef3c7;
          color: #92400e;
        }

        .alert-icon.info {
          background: #dbeafe;
          color: #1e40af;
        }

        .alert-title {
          flex: 1;
          font-size: 1.25rem;
          font-weight: bold;
          color: var(--gray-dark);
          margin: 0;
        }

        .alert-close {
          background: none;
          border: none;
          font-size: 1.5rem;
          color: var(--gray-medium);
          cursor: pointer;
          padding: 0.25rem;
          border-radius: 0.25rem;
          transition: var(--transition);
        }

        .alert-close:hover {
          background: var(--gray-light);
          color: var(--gray-dark);
        }

        .alert-content {
          padding: 1rem 1.5rem;
        }

        .alert-message {
          color: var(--gray-medium);
          line-height: 1.6;
          margin: 0;
        }

        .alert-actions {
          display: flex;
          gap: 1rem;
          padding: 0 1.5rem 1.5rem;
          justify-content: flex-end;
        }

        .alert-btn {
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: var(--border-radius);
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition);
          min-width: 80px;
        }

        .alert-btn.cancel {
          background: var(--gray-light);
          color: var(--gray-dark);
        }

        .alert-btn.cancel:hover {
          background: var(--gray-medium);
        }

        .alert-btn.confirm {
          background: var(--orange-light);
          color: white;
        }

        .alert-btn.confirm:hover {
          background: var(--orange-dark);
        }

        @keyframes alertSlideIn {
          from {
            opacity: 0;
            transform: translateY(-20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 480px) {
          .alert-modal {
            margin: 1rem;
          }

          .alert-actions {
            flex-direction: column;
          }

          .alert-btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
