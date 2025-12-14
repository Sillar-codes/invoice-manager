import { FC, useState } from 'react';
import UploadForm from './components/UploadForm';
import InvoiceList from './components/InvoiceList';
import InvoiceDetail from './components/InvoiceDetail';
import Toast from './components/Toast';
import { Menu, X } from 'lucide-react';

interface Invoice {
  _id: string;
  filename: string;
  extracted_data: any;
  created_at: string;
  status: string;
}

const App: FC = () => {
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleUploadSuccess = (data: any) => {
    setToast({
      message: `Invoice "${data.filename}" processed successfully!`,
      type: 'success',
    });
    setRefreshTrigger(prev => prev + 1);
  };

  const handleUploadError = (error: string) => {
    setToast({
      message: error,
      type: 'error',
    });
  };

  const handleSaveInvoice = () => {
    setRefreshTrigger(prev => prev + 1);
    setSelectedInvoice(null);
  };

  return (
    <div className="app min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-slate-200 sticky top-0 z-40">
        <div className="px-3 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="min-w-0 flex-1">
              <h1 className="text-xl sm:text-3xl font-bold text-slate-900 truncate">Invoice Manager</h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5 truncate">Upload and manage invoices</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-3 sm:py-6 px-3 sm:px-6 w-full overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Sidebar - Upload */}
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 top-24 max-h-[calc(100vh-120px)] overflow-y-auto mb-4">
            <UploadForm onSuccess={handleUploadSuccess} onError={handleUploadError} />
          </div>

          {/* Main Content - List */}
          <section className="md:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
              <InvoiceList key={refreshTrigger} onSelectInvoice={setSelectedInvoice} />
            </div>
          </section>
        </div>
      </main>

      {selectedInvoice && (
        <InvoiceDetail
          invoice={selectedInvoice}
          onClose={() => setSelectedInvoice(null)}
          onSave={handleSaveInvoice}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default App;