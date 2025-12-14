import os
import json
from datetime import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename
import pdfplumber
from PIL import Image
import io

from config import Config, config
from database import mongo, InvoiceDB
from llm_service import extract_invoice_data, validate_extracted_data
from models import INVOICE_STRUCTURE

# Create Flask app
app = Flask(__name__)

# Load configuration
env = os.getenv('FLASK_ENV', 'development')
app.config.from_object(config[env])

# Create upload folder if it doesn't exist
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# Initialize extensions
mongo.init_app(app)

# Configure CORS
CORS(app, resources={
    r"/api/*": {
        "origins": "*",
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization"],
        "supports_credentials": True
    }
})

def allowed_file(filename):
    """Check if file extension is allowed"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in app.config['ALLOWED_EXTENSIONS']

def convert_pdf_to_image(pdf_path):
    """Convert PDF first page to image for processing"""
    try:
        with pdfplumber.open(pdf_path) as pdf:
            if len(pdf.pages) == 0:
                print("Error: PDF has no pages")
                return None
            
            # Get first page and convert to image
            first_page = pdf.pages[0]
            image = first_page.to_image(resolution=200)  # 200 DPI for good quality
            
            # Save as PNG
            image_path = pdf_path.replace('.pdf', '_preview.png')
            image.save(image_path)
            return image_path
    except Exception as e:
        print(f"Error converting PDF: {str(e)}")
    return None

# Routes

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'timestamp': datetime.utcnow().isoformat()}), 200

@app.route('/api/upload', methods=['POST'])
def upload_document():
    """Upload and process invoice document"""
    try:
        # Check if file is present
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400
        
        file = request.files['file']
        
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        if not allowed_file(file.filename):
            return jsonify({'error': 'File type not allowed'}), 400
        
        # Save uploaded file
        filename = secure_filename(file.filename)
        timestamp = datetime.utcnow().strftime('%Y%m%d_%H%M%S_')
        filename = timestamp + filename
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(file_path)
        
        # Convert PDF to image if needed
        processing_path = file_path
        if file_path.lower().endswith('.pdf'):
            processing_path = convert_pdf_to_image(file_path)
            if not processing_path:
                return jsonify({'error': 'Could not process PDF'}), 500
        
        # Extract data using LLM
        extracted_data, raw_text = extract_invoice_data(processing_path)
        
        # Validate extracted data
        is_valid, validation_msg = validate_extracted_data(extracted_data)
        if not is_valid:
            return jsonify({'error': f'Invalid extraction result: {validation_msg}'}), 400
        
        # Create invoice record
        invoice_record = {
            'filename': file.filename,
            'file_path': file_path,
            'processing_path': processing_path,
            'extracted_data': extracted_data,
            'raw_text': raw_text,
            'status': 'completed',
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow(),
            'user_id': None
        }
        
        invoice_id = InvoiceDB.create_invoice(invoice_record)
        
        return jsonify({
            'id': invoice_id,
            'filename': file.filename,
            'extracted_data': extracted_data,
            'status': 'completed'
        }), 201
    
    except Exception as e:
        print(f"Error in upload_document: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/invoices', methods=['GET'])
def get_invoices():
    """Get all invoices"""
    try:
        skip = request.args.get('skip', 0, type=int)
        limit = request.args.get('limit', 20, type=int)
        
        invoices = InvoiceDB.get_all_invoices(skip=skip, limit=limit)
        total = InvoiceDB.count_invoices()
        
        return jsonify({
            'invoices': invoices,
            'total': total,
            'skip': skip,
            'limit': limit
        }), 200
    
    except Exception as e:
        print(f"Error in get_invoices: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/invoices/<invoice_id>', methods=['GET'])
def get_invoice(invoice_id):
    """Get specific invoice"""
    try:
        invoice = InvoiceDB.get_invoice(invoice_id)
        if not invoice:
            return jsonify({'error': 'Invoice not found'}), 404
        
        return jsonify(invoice), 200
    
    except Exception as e:
        print(f"Error in get_invoice: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/invoices/<invoice_id>', methods=['PUT'])
def update_invoice(invoice_id):
    """Update invoice extracted data"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        # Validate if updating extracted_data
        if 'extracted_data' in data:
            is_valid, validation_msg = validate_extracted_data(data['extracted_data'])
            if not is_valid:
                return jsonify({'error': f'Invalid data: {validation_msg}'}), 400
        
        # Update the invoice
        success = InvoiceDB.update_invoice(invoice_id, data)
        
        if success:
            invoice = InvoiceDB.get_invoice(invoice_id)
            return jsonify(invoice), 200
        else:
            return jsonify({'error': 'Failed to update invoice'}), 500
    
    except Exception as e:
        print(f"Error in update_invoice: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/invoices/<invoice_id>', methods=['DELETE'])
def delete_invoice(invoice_id):
    """Delete invoice"""
    try:
        success = InvoiceDB.delete_invoice(invoice_id)
        
        if success:
            return jsonify({'message': 'Invoice deleted successfully'}), 200
        else:
            return jsonify({'error': 'Invoice not found'}), 404
    
    except Exception as e:
        print(f"Error in delete_invoice: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/invoices/search', methods=['GET'])
def search_invoices():
    """Search invoices"""
    try:
        query = request.args.get('q', '', type=str)
        
        if not query:
            return jsonify({'error': 'Search query required'}), 400
        
        invoices = InvoiceDB.search_invoices(query)
        
        return jsonify({'invoices': invoices, 'count': len(invoices)}), 200
    
    except Exception as e:
        print(f"Error in search_invoices: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/invoices/<invoice_id>/image', methods=['GET'])
def get_invoice_image(invoice_id):
    """Get invoice image preview"""
    try:
        invoice = InvoiceDB.get_invoice(invoice_id)
        if not invoice:
            return jsonify({'error': 'Invoice not found'}), 404
        
        processing_path = invoice.get('processing_path')
        if not processing_path or not os.path.exists(processing_path):
            return jsonify({'error': 'Image not found'}), 404
        
        from flask import send_file
        return send_file(processing_path, mimetype='image/png')
    
    except Exception as e:
        print(f"Error in get_invoice_image: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/templates', methods=['GET'])
def get_templates():
    """Get invoice structure template"""
    return jsonify(INVOICE_STRUCTURE), 200

if __name__ == '__main__':
    with app.app_context():
        # Create indexes
        mongo.db.invoices.create_index('created_at')
        mongo.db.invoices.create_index('filename')
    
    app.run(debug=True, port=5000, host='0.0.0.0')
