import React, { useState, useRef } from 'react';
import { invoiceAPI } from '../api/invoiceAPI';
import { Upload, Loader } from 'lucide-react';
// Converted to Tailwind utilities; removed SCSS import

interface UploadFormProps {
  onSuccess: (data: any) => void;
  onError: (error: string) => void;
}

const UploadForm: React.FC<UploadFormProps> = ({ onSuccess, onError }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFile = async (file: File) => {
    const validTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/gif'];
    
    if (!validTypes.includes(file.type)) {
      onError('Please upload a PDF or image file (PNG, JPG, GIF)');
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      onError('File size must be less than 50MB');
      return;
    }

    setIsLoading(true);
    try {
      const response = await invoiceAPI.uploadDocument(file);
      onSuccess(response.data);
    } catch (error: any) {
      const message = error.response?.data?.error || 'Failed to upload file';
      onError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="upload-form">
      <div
        className={`w-full rounded-xl border-2 border-dashed p-6 min-h-[160px] flex items-center justify-center cursor-pointer transition-transform duration-200 ease-out bg-gradient-to-br from-white to-slate-50 ${isDragging ? 'border-sky-400 bg-sky-50 shadow-lg scale-[1.01] -translate-y-0.5' : 'border-slate-300'} ${isLoading ? 'opacity-60 pointer-events-none' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.png,.jpg,.jpeg,.gif"
          onChange={handleFileInput}
          disabled={isLoading}
          style={{ display: 'none' }}
        />

        {isLoading ? (
          <div className="upload-loading flex flex-col items-center gap-3 text-slate-600">
            <Loader className="spinner w-12 h-12 text-sky-500 animate-spin" />
            <p className="font-medium">Processing your invoice...</p>
          </div>
        ) : (
          <div className="upload-content flex flex-col items-center text-center text-slate-700">
            <div className="rounded-full bg-sky-50 p-3 mb-2 shadow-inner">
              <Upload size={44} className="text-sky-500" />
            </div>
            <h3 className="mt-2 text-lg font-semibold">Upload Invoice</h3>
            <p className="text-sm mt-1">Drag and drop your invoice file here, or click to select</p>
            <small className="text-xs text-slate-500 mt-1">Supports PDF and image files (PNG, JPG, GIF) up to 50MB</small>
            <div className="mt-3 flex gap-2">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs">Fast</span>
              <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs">Secure</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadForm;
