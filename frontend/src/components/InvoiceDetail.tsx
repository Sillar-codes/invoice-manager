import React, { useState, useEffect } from "react";
import { invoiceAPI } from "../api/invoiceAPI";
import { Save, X, Trash2 } from "lucide-react";
// Converted to Tailwind utilities; removed SCSS import

interface Invoice {
  _id: string;
  filename: string;
  extracted_data: any;
  processing_path?: string;
}

interface InvoiceDetailProps {
  invoice: Invoice | null;
  onClose: () => void;
  onSave: () => void;
}

const InvoiceDetail: React.FC<InvoiceDetailProps> = ({ invoice, onClose, onSave }) => {
  const [data, setData] = useState(invoice?.extracted_data);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (invoice) {
      setData(invoice.extracted_data);
      setHasChanges(false);
      loadImage();
    }
  }, [invoice]);

  const loadImage = async () => {
    if (!invoice) return;
    try {
      const response = await invoiceAPI.getInvoiceImage(invoice._id);
      const url = URL.createObjectURL(response.data);
      setImagePreview(url);
    } catch (error) {
      console.error("Failed to load image:", error);
    }
  };

  const handleHeaderChange = (field: string, value: any) => {
    setData({
      ...data,
      header: { ...data.header, [field]: value },
    });
    setHasChanges(true);
  };

  const handleSummaryChange = (field: string, value: any) => {
    setData({
      ...data,
      summary: { ...data.summary, [field]: value },
    });
    setHasChanges(true);
  };

  const handleLineItemChange = (index: number, field: string, value: any) => {
    const newItems = [...data.line_items];
    newItems[index] = { ...newItems[index], [field]: value };
    setData({ ...data, line_items: newItems });
    setHasChanges(true);
  };

  const handleAddLineItem = () => {
    setData({
      ...data,
      line_items: [
        ...data.line_items,
        {
          sequence_number: data.line_items.length,
          product_id: "",
          product_name: "",
          description: "",
          unit_price: 0,
          quantity: 0,
          unit_of_measure: "",
          line_total: 0,
          tax_amount: 0,
        },
      ],
    });
    setHasChanges(true);
  };

  const handleRemoveLineItem = (index: number) => {
    setData({
      ...data,
      line_items: data.line_items.filter((_: any, i: number) => i !== index),
    });
    setHasChanges(true);
  };

  const handleSave = async () => {
    if (!invoice) return;
    setIsSaving(true);
    try {
      await invoiceAPI.updateInvoice(invoice._id, { extracted_data: data });
      setHasChanges(false);
      onSave();
      alert("Invoice updated successfully!");
    } catch (error) {
      console.error("Failed to save invoice:", error);
      alert("Failed to save invoice");
    } finally {
      setIsSaving(false);
    }
  };

  if (!invoice || !data) {
    return null;
  }

  return (
    <div className="invoice-detail-modal fixed inset-0 flex items-center justify-center z-50">
      <div className="modal-overlay absolute inset-0 bg-black/50" onClick={onClose}></div>
      <div className="modal-content relative bg-white rounded-lg shadow-xl max-w-4xl max-h-[90vh] w-[90%] flex flex-col overflow-hidden">
        <div className="modal-header p-4 border-b border-slate-200 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-slate-800">{invoice.filename}</h2>
          <button className="btn-close text-slate-500 hover:text-slate-800" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="modal-body flex-1 overflow-y-auto p-4">
          <div className="detail-container flex flex-col gap-6">
            {/* Image Preview */}
            {imagePreview && (
              <div className="image-section">
                <h3>Document Preview</h3>
                <div className="image-container">
                  <img src={imagePreview} alt="Invoice" />
                </div>
              </div>
            )}

            {/* Header Section */}
            <div className="section">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Invoice Header</h3>
                {/* Basic Information Card */}
                <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm mb-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Invoice Number</label>
                      <input
                        type="text"
                        value={data.header.invoice_number}
                        onChange={(e) => handleHeaderChange("invoice_number", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Invoice Date</label>
                      <input
                        type="date"
                        value={data.header.invoice_date}
                        onChange={(e) => handleHeaderChange("invoice_date", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Due Date</label>
                      <input
                        type="date"
                        value={data.header.due_date}
                        onChange={(e) => handleHeaderChange("due_date", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Order Number</label>
                      <input
                        type="text"
                        value={data.header.order_number}
                        onChange={(e) => handleHeaderChange("order_number", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Company Information Card */}
                <div className="bg-white border border-slate-200 rounded-lg shadow-sm mb-2">
                  <div className="bg-slate-100 p-4 mb-4">
                    <h4 className="text-base font-semibold text-slate-800">Company Information</h4>
                  </div>
                  <div className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
                      <input
                        type="text"
                        value={data.header.company_name}
                        onChange={(e) => handleHeaderChange("company_name", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                      />
                      </div>
                      <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                      <input
                        type="text"
                        value={data.header.company_address}
                        onChange={(e) => handleHeaderChange("company_address", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                      />
                      </div>
                      <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                      <input
                        type="text"
                        value={data.header.company_city}
                        onChange={(e) => handleHeaderChange("company_city", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                      />
                      </div>
                      <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">State</label>
                      <input
                        type="text"
                        value={data.header.company_state}
                        onChange={(e) => handleHeaderChange("company_state", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                      />
                      </div>
                      <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Postal Code</label>
                      <input
                        type="text"
                        value={data.header.company_postal_code}
                        onChange={(e) => handleHeaderChange("company_postal_code", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                      />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Customer Information Card */}
                <div className="bg-white border border-slate-200 rounded-lg shadow-sm">
                  <div className="bg-slate-100 p-4 mb-4">
                    <h4 className="text-base font-semibold text-slate-800">Customer Information</h4>
                  </div>
                  <div className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-slate-700 mb-1">Customer Name</label>
                      <input
                        type="text"
                        value={data.header.customer_name}
                        onChange={(e) => handleHeaderChange("customer_name", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                      />
                      </div>
                      <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                      <input
                        type="text"
                        value={data.header.customer_address}
                        onChange={(e) => handleHeaderChange("customer_address", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                      />
                      </div>
                      <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                      <input
                        type="text"
                        value={data.header.customer_city}
                        onChange={(e) => handleHeaderChange("customer_city", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                      />
                      </div>
                      <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">State</label>
                      <input
                        type="text"
                        value={data.header.customer_state}
                        onChange={(e) => handleHeaderChange("customer_state", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                      />
                      </div>
                      <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Postal Code</label>
                      <input
                        type="text"
                        value={data.header.customer_postal_code}
                        onChange={(e) => handleHeaderChange("customer_postal_code", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                      />
                      </div>
                      <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Contact Person</label>
                      <input
                        type="text"
                        value={data.header.contact_person}
                        onChange={(e) => handleHeaderChange("contact_person", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                      />
                      </div>
                      <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                      <input
                        type="email"
                        value={data.header.email}
                        onChange={(e) => handleHeaderChange("email", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                      />
                      </div>
                      <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                      <input
                        type="tel"
                        value={data.header.phone}
                        onChange={(e) => handleHeaderChange("phone", e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                      />
                      </div>
                    </div>
                  </div>
                </div>
            </div>

            {/* Line Items Section */}
            <div className="section">
              <div className="section-header flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-800">Line Items</h3>
                <button 
                  className="px-4 py-2 rounded-md bg-gradient-to-r from-sky-500 to-cyan-500 text-white hover:from-sky-600 hover:to-cyan-600 shadow-md transition-all duration-200 font-medium"
                  onClick={handleAddLineItem}
                >
                  + Add Item
                </button>
              </div>

              <div className="overflow-x-auto rounded-lg border border-slate-200 shadow-sm">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
                      <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Product ID</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Product Name</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Description</th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-slate-700 uppercase tracking-wider">Qty</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Unit</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-slate-700 uppercase tracking-wider">Unit Price</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-slate-700 uppercase tracking-wider">Line Total</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-slate-700 uppercase tracking-wider">Tax</th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-slate-700 uppercase tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.line_items.map((item: any, index: number) => (
                      <tr 
                        key={index} 
                        className="border-b border-slate-100 hover:bg-sky-50 transition-colors duration-150"
                      >
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            value={item.product_id}
                            onChange={(e) => handleLineItemChange(index, "product_id", e.target.value)}
                            className="w-full px-2 py-1 text-sm border border-slate-200 rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent"
                            placeholder="ID"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            value={item.product_name}
                            onChange={(e) => handleLineItemChange(index, "product_name", e.target.value)}
                            className="w-full px-2 py-1 text-sm border border-slate-200 rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent"
                            placeholder="Product Name"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            value={item.description}
                            onChange={(e) => handleLineItemChange(index, "description", e.target.value)}
                            className="w-full px-2 py-1 text-sm border border-slate-200 rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent"
                            placeholder="Description"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => handleLineItemChange(index, "quantity", parseFloat(e.target.value))}
                            className="w-full px-2 py-1 text-sm text-center border border-slate-200 rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent"
                            placeholder="0"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            value={item.unit_of_measure}
                            onChange={(e) => handleLineItemChange(index, "unit_of_measure", e.target.value)}
                            className="w-full px-2 py-1 text-sm border border-slate-200 rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent"
                            placeholder="Unit"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="number"
                            step="0.01"
                            value={item.unit_price}
                            onChange={(e) => handleLineItemChange(index, "unit_price", parseFloat(e.target.value))}
                            className="w-full px-2 py-1 text-sm text-right border border-slate-200 rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent"
                            placeholder="0.00"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="number"
                            step="0.01"
                            value={item.line_total}
                            onChange={(e) => handleLineItemChange(index, "line_total", parseFloat(e.target.value))}
                            className="w-full px-2 py-1 text-sm text-right border border-slate-200 rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent"
                            placeholder="0.00"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="number"
                            step="0.01"
                            value={item.tax_amount}
                            onChange={(e) => handleLineItemChange(index, "tax_amount", parseFloat(e.target.value))}
                            className="w-full px-2 py-1 text-sm text-right border border-slate-200 rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent"
                            placeholder="0.00"
                          />
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button
                            className="px-3 py-1 text-sm font-medium rounded-md bg-rose-50 text-rose-600 hover:bg-rose-200 transition-colors duration-150"
                            onClick={() => handleRemoveLineItem(index)}
                            title="Remove this item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {data.line_items.length === 0 && (
                <div className="text-center py-8 text-slate-500">
                  <p className="text-sm">No line items yet. Click "Add Item" to create one.</p>
                </div>
              )}
            </div>

            {/* Summary Section */}
            <div className="section bg-white border border-slate-200 rounded-lg shadow-sm">
              <div className="p-4 bg-slate-100 mb-4">
                <h3 className="text-lg font-semibold text-slate-800">Summary</h3>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Subtotal</label>
                  <input
                    type="number"
                    step="0.01"
                    value={data.summary.subtotal}
                    onChange={(e) => handleSummaryChange("subtotal", parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                  </div>
                  <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tax Total</label>
                  <input
                    type="number"
                    step="0.01"
                    value={data.summary.tax_total}
                    onChange={(e) => handleSummaryChange("tax_total", parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                  </div>
                  <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Shipping</label>
                  <input
                    type="number"
                    step="0.01"
                    value={data.summary.shipping}
                    onChange={(e) => handleSummaryChange("shipping", parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                  </div>
                  <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Discount</label>
                  <input
                    type="number"
                    step="0.01"
                    value={data.summary.discount}
                    onChange={(e) => handleSummaryChange("discount", parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                  </div>
                  <div className="md:col-span-2 pt-2 border-t border-slate-200">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Total Amount</label>
                  <input
                    type="number"
                    step="0.01"
                    value={data.summary.total_amount}
                    onChange={(e) =>
                    handleSummaryChange("total_amount", parseFloat(e.target.value))
                    }
                    className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300 font-semibold"
                  />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Currency</label>
                  <input
                    type="text"
                    value={data.summary.currency}
                    onChange={(e) => handleSummaryChange("currency", e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                  </div>
                  <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Payment Terms</label>
                  <input
                    type="text"
                    value={data.summary.payment_terms}
                    onChange={(e) => handleSummaryChange("payment_terms", e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
                  <textarea
                  value={data.summary.notes}
                  onChange={(e) => handleSummaryChange("notes", e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer flex justify-end gap-3 p-4 border-t border-slate-100">
          <button className="btn-cancel px-4 py-2 rounded-md bg-white border border-slate-200 text-slate-600 hover:bg-slate-50" onClick={onClose}>
            Close
          </button>
          <button
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-white shadow ${hasChanges && !isSaving ? "bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-600 hover:to-emerald-600" : "bg-slate-300 cursor-not-allowed"}`}
            onClick={handleSave}
            disabled={!hasChanges || isSaving}
          >
            <Save size={18} className={`${isSaving ? "animate-spin" : ""}`} />
            <span>{isSaving ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default InvoiceDetail;
