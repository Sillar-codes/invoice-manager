import React from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';
// Using Tailwind utilities for toast styling

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300);
    }, 4500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed top-6 left-1/2 z-50 flex items-center gap-3 px-4 py-3 rounded-md shadow transform transition-all duration-300 -translate-x-1/2 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'} ${type === 'success' ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'}`}>
      {type === 'success' ? (
        <CheckCircle size={20} className={type === 'success' ? 'text-emerald-500' : 'text-rose-500'} />
      ) : (
        <AlertCircle size={20} className={type === 'error' ? 'text-emerald-500' : 'text-rose-500'} />
      )}
      <p className="text-sm">{message}</p>
    </div>
  );
};

export default Toast;
