from datetime import datetime
from bson import ObjectId

class Invoice:
    """Invoice document model"""
    
    def __init__(self, filename, file_path, extracted_data=None, raw_text=None, user_id=None):
        self.filename = filename
        self.file_path = file_path
        self.extracted_data = extracted_data or {}
        self.raw_text = raw_text or ""
        self.user_id = user_id
        self.created_at = datetime.utcnow()
        self.updated_at = datetime.utcnow()
        self.status = "processing"  # processing, completed, failed
    
    def to_dict(self):
        """Convert to dictionary for MongoDB storage"""
        return {
            'filename': self.filename,
            'file_path': self.file_path,
            'extracted_data': self.extracted_data,
            'raw_text': self.raw_text,
            'user_id': self.user_id,
            'created_at': self.created_at,
            'updated_at': self.updated_at,
            'status': self.status
        }
    
    @staticmethod
    def from_dict(data):
        """Create Invoice from MongoDB document"""
        invoice = Invoice(
            filename=data.get('filename'),
            file_path=data.get('file_path'),
            extracted_data=data.get('extracted_data'),
            raw_text=data.get('raw_text'),
            user_id=data.get('user_id')
        )
        invoice._id = data.get('_id')
        invoice.created_at = data.get('created_at')
        invoice.updated_at = data.get('updated_at')
        invoice.status = data.get('status', 'processing')
        return invoice


# Invoice structure template (mirroring SalesOrderHeader and SalesOrderDetail)
INVOICE_STRUCTURE = {
    "header": {
        "invoice_number": "",
        "invoice_date": "",
        "due_date": "",
        "order_date": "",
        "order_number": "",
        "company_name": "",
        "company_address": "",
        "company_city": "",
        "company_state": "",
        "company_postal_code": "",
        "company_country": "",
        "customer_name": "",
        "customer_address": "",
        "customer_city": "",
        "customer_state": "",
        "customer_postal_code": "",
        "customer_country": "",
        "contact_person": "",
        "email": "",
        "phone": ""
    },
    "line_items": [
        {
            "sequence_number": 0,
            "product_id": "",
            "product_name": "",
            "description": "",
            "unit_price": 0.0,
            "quantity": 0,
            "unit_of_measure": "",
            "line_total": 0.0,
            "tax_amount": 0.0
        }
    ],
    "summary": {
        "subtotal": 0.0,
        "tax_total": 0.0,
        "shipping": 0.0,
        "discount": 0.0,
        "total_amount": 0.0,
        "currency": "USD",
        "payment_terms": "",
        "notes": ""
    }
}
