from flask_pymongo import PyMongo
from bson import ObjectId

mongo = PyMongo()

class InvoiceDB:
    """Database operations for invoices"""
    
    @staticmethod
    def create_invoice(invoice_data):
        """Create a new invoice record"""
        try:
            result = mongo.db.invoices.insert_one(invoice_data)
            return str(result.inserted_id)
        except Exception as e:
            print(f"Error creating invoice: {str(e)}")
            raise
    
    @staticmethod
    def get_invoice(invoice_id):
        """Get invoice by ID"""
        try:
            invoice = mongo.db.invoices.find_one({'_id': ObjectId(invoice_id)})
            if invoice:
                invoice['_id'] = str(invoice['_id'])
            return invoice
        except Exception as e:
            print(f"Error getting invoice: {str(e)}")
            return None
    
    @staticmethod
    def get_all_invoices(skip=0, limit=20):
        """Get all invoices with pagination"""
        try:
            invoices = list(mongo.db.invoices.find().skip(skip).limit(limit).sort('created_at', -1))
            for invoice in invoices:
                invoice['_id'] = str(invoice['_id'])
            return invoices
        except Exception as e:
            print(f"Error getting invoices: {str(e)}")
            return []
    
    @staticmethod
    def update_invoice(invoice_id, update_data):
        """Update invoice data"""
        try:
            from datetime import datetime
            update_data['updated_at'] = datetime.utcnow()
            result = mongo.db.invoices.update_one(
                {'_id': ObjectId(invoice_id)},
                {'$set': update_data}
            )
            return result.modified_count > 0
        except Exception as e:
            print(f"Error updating invoice: {str(e)}")
            return False
    
    @staticmethod
    def delete_invoice(invoice_id):
        """Delete invoice"""
        try:
            result = mongo.db.invoices.delete_one({'_id': ObjectId(invoice_id)})
            return result.deleted_count > 0
        except Exception as e:
            print(f"Error deleting invoice: {str(e)}")
            return False
    
    @staticmethod
    def search_invoices(query):
        """Search invoices by various fields"""
        try:
            search_filter = {
                '$or': [
                    {'filename': {'$regex': query, '$options': 'i'}},
                    {'extracted_data.header.invoice_number': {'$regex': query, '$options': 'i'}},
                    {'extracted_data.header.customer_name': {'$regex': query, '$options': 'i'}},
                    {'extracted_data.header.company_name': {'$regex': query, '$options': 'i'}}
                ]
            }
            invoices = list(mongo.db.invoices.find(search_filter).sort('created_at', -1))
            for invoice in invoices:
                invoice['_id'] = str(invoice['_id'])
            return invoices
        except Exception as e:
            print(f"Error searching invoices: {str(e)}")
            return []
    
    @staticmethod
    def count_invoices():
        """Get total count of invoices"""
        try:
            return mongo.db.invoices.count_documents({})
        except Exception as e:
            print(f"Error counting invoices: {str(e)}")
            return 0
