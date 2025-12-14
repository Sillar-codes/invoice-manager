# Invoice Extraction AI - Document Processing Application

A modern web application that uses AI (Claude Vision API) to automatically extract structured data from invoice documents. Built with React/TypeScript frontend and Flask backend with MongoDB database.

## Features

✨ **Document Upload & Processing**
- Drag-and-drop or click-to-upload interface
- Support for PDF and image files (PNG, JPG, GIF)
- Real-time document processing with AI

🤖 **AI-Powered Extraction**
- Uses Anthropic Claude Vision API for accurate OCR and data extraction
- Structured extraction following SalesOrderHeader/Detail format
- Handles multiple invoice templates

💾 **Database Management**
- MongoDB integration for persistent data storage
- View, edit, and update extracted invoice data
- Search and filter by invoice number, customer, or company

📊 **Intuitive UI**
- Clean, modern interface with Tailwind CSS
- Invoice list with pagination and search
- Detail modal for viewing and editing extracted data
- Document preview with extracted information side-by-side

## Project Structure

```
CaseStudy/
├── frontend/                 # React/TypeScript frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── UploadForm.tsx
│   │   │   ├── InvoiceList.tsx
│   │   │   ├── InvoiceDetail.tsx
│   │   │   └── Toast.tsx
│   │   ├── api/
│   │   │   └── invoiceAPI.ts  # API client
│   │   ├── App.tsx
│   │   ├── index.tsx
│   │   └── *.scss          # Component styles
│   ├── package.json
│   ├── webpack.config.js
│   └── tsconfig.json
│
└── backend/                  # Flask backend
    ├── app.py              # Flask application
    ├── config.py           # Configuration
    ├── models.py           # Data models
    ├── database.py         # MongoDB operations
    ├── llm_service.py      # Claude API integration
    ├── generate_samples.py # Sample invoice generator
    ├── requirements.txt
    ├── .env
    └── uploads/            # Uploaded documents
```

## Data Structure

### Invoice Model (Mirroring SalesOrderHeader/Detail)

```json
{
  "_id": "ObjectId",
  "filename": "Invoice_2024_001.pdf",
  "extracted_data": {
    "header": {
      "invoice_number": "INV-2024-001",
      "invoice_date": "2024-12-13",
      "due_date": "2025-01-12",
      "order_number": "PO-001",
      "company_name": "TechCorp Industries",
      "company_address": "123 Innovation Drive",
      "company_city": "San Francisco",
      "company_state": "CA",
      "company_postal_code": "94105",
      "company_country": "USA",
      "customer_name": "Acme Corporation",
      "customer_address": "456 Commerce Ave",
      "customer_city": "New York",
      "customer_state": "NY",
      "customer_postal_code": "10001",
      "customer_country": "USA",
      "contact_person": "John Smith",
      "email": "john@acme.com",
      "phone": "(555) 987-6543"
    },
    "line_items": [
      {
        "sequence_number": 1,
        "product_id": "PROD-001",
        "product_name": "Software License",
        "description": "Annual enterprise license",
        "unit_price": 5000.00,
        "quantity": 2,
        "unit_of_measure": "license",
        "line_total": 10000.00,
        "tax_amount": 800.00
      }
    ],
    "summary": {
      "subtotal": 18500.00,
      "tax_total": 1480.00,
      "shipping": 0.00,
      "discount": 0.00,
      "total_amount": 19980.00,
      "currency": "USD",
      "payment_terms": "Net 30",
      "notes": "Thank you for your business!"
    }
  },
  "status": "completed",
  "created_at": "2024-12-13T10:30:00Z",
  "updated_at": "2024-12-13T10:30:00Z"
}
```

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- Python 3.8+
- MongoDB 4.4+ (local or Atlas)
- Anthropic API key (Claude API)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create a Python virtual environment:**
   ```bash
   # Windows
   python -m venv venv
   venv\Scripts\activate

   # macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables:**
   Create/edit `.env` file:
   ```
   FLASK_ENV=development
   FLASK_APP=app.py
   MONGO_URI=mongodb://localhost:27017/invoice_extraction
   ANTHROPIC_API_KEY=your-anthropic-api-key-here
   ```

5. **Generate sample invoices (optional):**
   ```bash
   python generate_samples.py
   ```
   This creates three sample invoice PDFs in the `samples/` directory for testing.

6. **Start the Flask server:**
   ```bash
   flask run
   # Server runs on http://localhost:5000
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   # App runs on http://localhost:8080
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

### MongoDB Setup

**Option 1: Local MongoDB**
```bash
# Install MongoDB Community Edition
# Windows: Download from https://www.mongodb.com/try/download/community
# macOS: brew install mongodb-community
# Linux: Follow official documentation

# Start MongoDB
mongod
```

**Option 2: MongoDB Atlas (Cloud)**
1. Create a cluster at https://www.mongodb.com/cloud/atlas
2. Get connection string
3. Update `.env`:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/invoice_extraction
   ```

## API Endpoints

### Health Check
- `GET /health` - Server health status

### Document Upload
- `POST /api/upload` - Upload and process document
  - Form data: `file` (PDF or image)
  - Returns: Extracted invoice data

### Invoice Management
- `GET /api/invoices` - Get all invoices (paginated)
- `GET /api/invoices/<id>` - Get specific invoice
- `PUT /api/invoices/<id>` - Update invoice data
- `DELETE /api/invoices/<id>` - Delete invoice
- `GET /api/invoices/search?q=<query>` - Search invoices
- `GET /api/invoices/<id>/image` - Get invoice image preview

### Templates
- `GET /api/templates` - Get invoice structure template

## Usage

### Uploading Documents

1. **Click the upload area** or drag-and-drop a document
2. Supported formats:
   - PDF files (converted to images for processing)
   - PNG, JPG, JPEG, GIF images
   - Maximum file size: 50MB

3. **Wait for processing** - The AI will extract data from the document
4. **View results** in the invoice list

### Viewing & Editing

1. Click the **View** or **Edit** button on an invoice
2. A modal opens showing:
   - Document preview (left side)
   - Extracted data fields (right side)
3. Edit any field and click **Save Changes**

### Searching

Use the search box to find invoices by:
- Invoice number
- Customer name
- Company name

## Scaling Strategies

### For Higher Volume

1. **Async Processing**
   - Use Celery for background job processing
   - Queue documents and process asynchronously
   - Implement progress tracking

2. **Caching Layer**
   - Add Redis for caching extracted data
   - Cache frequently accessed invoices

3. **API Rate Limiting**
   - Implement request throttling
   - Batch API calls to Claude

### For Additional Document Types

1. **Template Detection**
   - Detect document type automatically
   - Use specialized extractors per type
   - Support: Invoices, Purchase Orders, Receipts, etc.

2. **Document Classification**
   - Pre-process to identify document type
   - Route to appropriate extraction pipeline

### For Production Deployment

1. **Containerization**
   ```dockerfile
   # Dockerfile for backend
   FROM python:3.9
   WORKDIR /app
   COPY requirements.txt .
   RUN pip install -r requirements.txt
   COPY . .
   CMD ["gunicorn", "--bind", "0.0.0.0:5000", "app:app"]
   ```

   ```dockerfile
   # Dockerfile for frontend
   FROM node:18
   WORKDIR /app
   COPY package*.json .
   RUN npm install
   COPY . .
   RUN npm run build
   FROM nginx:alpine
   COPY --from=0 /app/build /usr/share/nginx/html
   ```

2. **Docker Compose**
   ```yaml
   version: '3.8'
   services:
     mongo:
       image: mongo:latest
       ports:
         - "27017:27017"
     backend:
       build: ./backend
       ports:
         - "5000:5000"
       environment:
         MONGO_URI: mongodb://mongo:27017/invoice_extraction
     frontend:
       build: ./frontend
       ports:
         - "80:80"
   ```

3. **Infrastructure**
   - Deploy on AWS, GCP, or Azure
   - Use managed databases (MongoDB Atlas)
   - Use CDN for frontend assets
   - Implement load balancing for multiple instances

4. **Performance Optimization**
   - Implement document compression before upload
   - Add image optimization
   - Cache extraction results
   - Implement incremental indexing in MongoDB

5. **Security**
   - Add authentication (JWT/OAuth)
   - Implement RBAC (Role-Based Access Control)
   - Encrypt sensitive data
   - Add audit logging
   - Use HTTPS only

6. **Monitoring & Logging**
   - ELK stack for logging
   - DataDog or New Relic for monitoring
   - Set up alerts for failures
   - Track API performance metrics

## Sample Invoices

Three sample invoice templates are provided:

1. **Template 1: TechCorp Industries** - Modern minimal design
   - 3 line items (software license, implementation, support)
   - Professional IT company format

2. **Template 2: Manufacture Ltd** - Traditional formal design
   - 4 line items (industrial equipment, motors, valves, labor)
   - B2B manufacturing format

3. **Template 3: Creative Studio Inc** - Colorful creative design
   - 5 line items (branding, design, web, copywriting, revisions)
   - Creative services format

Generate samples:
```bash
cd backend
python generate_samples.py
```

The samples demonstrate extraction across different invoice templates and styles.

## Testing Workflow

1. **Generate sample invoices**
   ```bash
   python backend/generate_samples.py
   ```

2. **Start backend**
   ```bash
   cd backend && flask run
   ```

3. **Start frontend**
   ```bash
   cd frontend && npm run dev
   ```

4. **Upload invoices**
   - Drag sample PDFs from `backend/samples/` to the upload area
   - Watch as AI extracts data

5. **View results**
   - Check extracted data in the invoice list
   - Click to view/edit details

6. **Demonstrate differences**
   - Compare different templates
   - Show how the same AI extracts different structures
   - Edit and save modified data

## Technologies Used

### Frontend
- React 18 with TypeScript
- Tailwind CSS + SCSS modules
- Lucide React (icons)
- Axios (HTTP client)
- Webpack (bundler)

### Backend
- Flask (Python web framework)
- Flask-PyMongo (MongoDB integration)
- Flask-CORS (cross-origin support)
- Anthropic Claude API (vision/extraction)
- pdf2image (PDF processing)
- Pillow (image handling)

### Database
- MongoDB (NoSQL document database)
- Indexes on created_at, filename

### Infrastructure
- Docker & Docker Compose
- Nginx (frontend server)
- Gunicorn (Python WSGI server)

## Troubleshooting

### Port Already in Use
```bash
# Find and kill process on port 5000
lsof -i :5000
kill -9 <PID>

# Find and kill process on port 8080
lsof -i :8080
kill -9 <PID>
```

### MongoDB Connection Error
- Check MongoDB is running: `mongosh`
- Verify connection string in `.env`
- Check firewall settings

### API Key Issues
- Ensure `ANTHROPIC_API_KEY` is set in `.env`
- Verify API key is valid (not expired)
- Check rate limits

### CORS Errors
- Backend CORS is enabled for all origins in development
- Update `CORS(app)` in `app.py` for production

## Future Enhancements

1. **Multi-language Support** - Extract invoices in multiple languages
2. **Batch Processing** - Upload and process multiple documents
3. **Custom Templates** - Create custom extraction templates
4. **Webhook Integration** - Notify external systems of extracted data
5. **Machine Learning** - Train custom models for specific invoice types
6. **Export Formats** - Export to Excel, CSV, JSON
7. **Historical Tracking** - Track changes to invoice data over time
8. **Email Integration** - Process invoices from email attachments

## License

MIT

## Support

For issues or questions, please refer to the documentation or create an issue in the repository.
