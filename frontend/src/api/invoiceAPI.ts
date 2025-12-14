import axios from 'axios';

// Use relative path so it works with ngrok and local access
const API_BASE_URL = '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const invoiceAPI = {
  // Upload document
  uploadDocument: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiClient.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Get all invoices
  getInvoices: async (skip = 0, limit = 20) => {
    return apiClient.get('/invoices', {
      params: { skip, limit },
    });
  },

  // Get specific invoice
  getInvoice: async (id: string) => {
    return apiClient.get(`/invoices/${id}`);
  },

  // Update invoice
  updateInvoice: async (id: string, data: any) => {
    return apiClient.put(`/invoices/${id}`, data);
  },

  // Delete invoice
  deleteInvoice: async (id: string) => {
    return apiClient.delete(`/invoices/${id}`);
  },

  // Search invoices
  searchInvoices: async (query: string) => {
    return apiClient.get('/invoices/search', {
      params: { q: query },
    });
  },

  // Get invoice image
  getInvoiceImage: async (id: string) => {
    return apiClient.get(`/invoices/${id}/image`, {
      responseType: 'blob',
    });
  },

  // Get template
  getTemplate: async () => {
    return apiClient.get('/templates');
  },

  // Health check
  healthCheck: async () => {
    return apiClient.get('/health');
  },
};

export default apiClient;
