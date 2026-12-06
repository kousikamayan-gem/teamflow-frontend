import React from 'react'
import { useEffect } from 'react';

const Notification = ({ type, message, onClose }) => {

    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => clearTimeout(timer);
    }, [message, onClose]);

  return (
    <div className={`alert ${
            type === 'success' ? 'alert-success' : 'alert-error'
        } fixed bottom-5 right-5  w-auto bg-green-100 max-w-sm shadow-lg z-50`}>
            <span>{message}</span>
            <button className="btn btn-sm btn-circle btn-ghost" onClick={onClose}>
                ✕
            </button>
        </div>
  )
}

export default Notification