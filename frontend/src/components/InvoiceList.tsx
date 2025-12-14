import React, { useState, useEffect } from 'react';
import { invoiceAPI } from '../api/invoiceAPI';
// Using Tailwind utilities instead of SCSS
import { Trash2, Edit2, Loader, ArrowRight, ArrowLeft, ArrowLeftSquare } from 'lucide-react';
import ConfirmDialog from './ConfirmDialog';

interface Invoice {
  _id: string;
  filename: string;
  extracted_data: any;
  created_at: string;
  status: string;
}

interface InvoiceListProps {
  onSelectInvoice: (invoice: Invoice) => void;
}

const InvoiceList: React.FC<InvoiceListProps> = ({ onSelectInvoice }) => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [skip, setSkip] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, invoiceId: '' });

  useEffect(() => {
    loadInvoices();
  }, [skip]);

  const loadInvoices = async () => {
    setLoading(true);
    try {
      const response = await invoiceAPI.getInvoices(skip, 10);
      setInvoices(response.data.invoices);
      setTotal(response.data.total);
    } catch (error) {
      console.error('Failed to load invoices:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim() === '') {
      setSkip(0);
      loadInvoices();
    } else {
      setLoading(true);
      try {
        const response = await invoiceAPI.searchInvoices(query);
        setInvoices(response.data.invoices);
        setTotal(response.data.count);
      } catch (error) {
        console.error('Search failed:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleDelete = async (id: string) => {
    setDeleteDialog({ isOpen: true, invoiceId: id });
  };

  const confirmDelete = async () => {
    try {
      await invoiceAPI.deleteInvoice(deleteDialog.invoiceId);
      setDeleteDialog({ isOpen: false, invoiceId: '' });
      loadInvoices();
    } catch (error) {
      console.error('Failed to delete invoice:', error);
      setDeleteDialog({ isOpen: false, invoiceId: '' });
    }
  };

  const cancelDelete = () => {
    setDeleteDialog({ isOpen: false, invoiceId: '' });
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString();
  };

  const getInvoiceNumber = (invoice: Invoice) => {
    return invoice.extracted_data?.header?.invoice_number || 'N/A';
  };

  const getCustomerName = (invoice: Invoice) => {
    return invoice.extracted_data?.header?.customer_name || 'N/A';
  };

  const getTotalAmount = (invoice: Invoice) => {
    const amount = invoice.extracted_data?.summary?.total_amount;
    return amount ? `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : 'N/A';
  };

  const pageSize = 10;
  const currentPage = Math.floor(skip / pageSize) + 1;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const getPageNumbers = () => {
    const pages: number[] = [];
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, start + 4);
    if (end - start < 4) start = Math.max(1, end - 4);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  return (
    <div className="invoice-list p-4">
      <ConfirmDialog
        isOpen={deleteDialog.isOpen}
        title="Delete Invoice"
        message="Are you sure you want to delete this invoice? This action cannot be undone."
        confirmText="Delete"
        cancelText="Keep It"
        isDangerous={true}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />

      <div className="list-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <h2 className="text-xl font-semibold text-slate-800">Processed Invoices</h2>
        <input
          type="text"
          placeholder="Search by invoice number, customer, or company..."
          value={searchQuery}
          onChange={handleSearch}
          autoComplete="off"
          className="search-input w-full sm:w-1/3 px-3 py-2 bg-white text-slate-800 placeholder:text-slate-400 border border-slate-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-sky-300 transition-colors duration-150"
        />
      </div>

      {invoices.length === 0 && (
        <div className="empty-state bg-slate-50 rounded-md p-6 text-center">
          <p className="text-slate-600">No invoices found. Upload one to get started!</p>
        </div>
      )}

      {invoices.length > 0 && (
        <>
          <div className="relative table-container overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="p-3 text-left font-medium text-slate-600">Invoice #</th>
                  <th className="p-3 text-left font-medium text-slate-600">Customer</th>
                  <th className="p-3 text-left font-medium text-slate-600">Amount</th>
                  <th className="p-3 text-left font-medium text-slate-600">Date</th>
                  <th className="p-3 text-left font-medium text-slate-600">Filename</th>
                  <th className="p-3 text-left font-medium text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr key={invoice._id} className="border-b transition-colors duration-300 cursor-pointer" onClick={() => onSelectInvoice(invoice)}>
                    <td className="p-3 font-semibold text-slate-800">{getInvoiceNumber(invoice)}</td>
                    <td className="p-3 text-slate-700">{getCustomerName(invoice)}</td>
                    <td className="p-3 text-slate-800 font-semibold">{getTotalAmount(invoice)}</td>
                    <td className="p-3 text-slate-500">{formatDate(invoice.created_at)}</td>
                    <td className="p-3 text-slate-500 truncate max-w-[180px]">{invoice.filename}</td>
                    <td className="p-3 flex gap-2">
                      <button
                        className="p-2 rounded hover:bg-slate-100 text-amber-600"
                        onClick={() => onSelectInvoice(invoice)}
                        title="Edit"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        className="p-2 rounded hover:bg-slate-100 text-rose-600"
                        onClick={e => {
                          e.stopPropagation();
                          handleDelete(invoice._id);
                        }}
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {loading && (<div role="status" className="absolute -translate-x-1/2 -translate-y-1/2 top-2/4 left-1/2">
              <Loader className="spinner w-12 h-12 text-sky-500 animate-spin" />
            </div>)}
          </div>

          <div className="pagination flex items-center justify-between mt-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSkip(Math.max(0, skip - pageSize))}
                disabled={skip === 0}
                className={`px-3 py-1 rounded-md border ${skip === 0 ? 'text-slate-400 border-slate-200' : 'text-slate-700 border-slate-300 hover:bg-slate-100'}`}
              >
                <ArrowLeft size={16} />
              </button>

              {getPageNumbers().map((p) => (
                <button
                  key={p}
                  onClick={() => setSkip((p - 1) * pageSize)}
                  className={`px-3 py-1 rounded-md ${p === currentPage ? 'bg-sky-500 text-white' : 'text-slate-700 hover:bg-slate-100'}`}
                  aria-current={p === currentPage ? 'page' : undefined}
                >
                  {p}
                </button>
              ))}

              <button
                onClick={() => setSkip(Math.min((totalPages - 1) * pageSize, skip + pageSize))}
                disabled={skip + pageSize >= total}
                className={`px-3 py-1 rounded-md border ${skip + pageSize >= total ? 'text-slate-400 border-slate-200' : 'text-slate-700 border-slate-300 hover:bg-slate-100'}`}
              >
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="text-sm text-slate-600">
              {Math.min(skip + pageSize, total)} of {total} — Page {currentPage}/{totalPages}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default InvoiceList;
