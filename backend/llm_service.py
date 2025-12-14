import base64
import json
import traceback
from config import Config

# Try to import and initialize the Anthropic client; if it fails, fall back to a stub
try:
    from anthropic import Anthropic
    try:
        client = Anthropic(api_key=Config.ANTHROPIC_API_KEY)
    except Exception:
        client = None
        print("Warning: Anthropic client failed to initialize. Falling back to stub.\n", traceback.format_exc())
except Exception:
    Anthropic = None
    client = None
    print("Warning: anthropic package not available; LLM calls will be stubbed.\n", traceback.format_exc())

from models import INVOICE_STRUCTURE

def encode_image_to_base64(image_path):
    """Convert image to base64 for API submission"""
    with open(image_path, "rb") as image_file:
        return base64.standard_b64encode(image_file.read()).decode("utf-8")

def extract_invoice_data(image_path):
    """
    Extract invoice data using OpenAI Vision API
    Returns structured invoice data
    """
    
    try:
        # Encode image
        base64_image = encode_image_to_base64(image_path)
        
        # Determine image type
        if image_path.lower().endswith('.pdf'):
            media_type = "application/pdf"
        elif image_path.lower().endswith(('.png', '.jpg', '.jpeg')):
            media_type = f"image/{image_path.split('.')[-1].lower()}"
        else:
            media_type = "image/png"
        
        # Create extraction prompt
        extraction_prompt = """
        You are an expert invoice data extraction system. Analyze this invoice image and extract all relevant information.
        
        Return the data in the following JSON structure:
        {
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
        
        Extract ALL visible information from the invoice. For numeric fields, use numbers (not text).
        For dates, use ISO format (YYYY-MM-DD). Leave fields empty string if not found.
        Return ONLY valid JSON, no additional text.
        """
        
        # If the client isn't available, return an empty invoice structure as a safe stub
        if not client:
            print("LLM client unavailable — returning empty invoice structure stub for", image_path)
            # Deep-copy the template to avoid accidental mutation
            from copy import deepcopy
            extracted_data = deepcopy(INVOICE_STRUCTURE)
            # Provide a tiny raw_text placeholder
            raw_text = ""
            return extracted_data, raw_text

        # Call OpenAI Vision API
        message = client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=2048,
            messages=[
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "image",
                            "source": {
                                "type": "base64",
                                "media_type": media_type,
                                "data": base64_image,
                            },
                        },
                        {
                            "type": "text",
                            "text": extraction_prompt
                        }
                    ],
                }
            ],
        )

        # Parse response
        response_text = message.content[0].text

        # Try to extract JSON from response
        try:
            extracted_data = json.loads(response_text)
        except json.JSONDecodeError:
            # If JSON parsing fails, try to extract JSON from the text
            import re
            json_match = re.search(r'\{[\s\S]*\}', response_text)
            if json_match:
                extracted_data = json.loads(json_match.group())
            else:
                raise ValueError("Could not parse extracted data")

        return extracted_data, response_text
    
    except Exception as e:
        print(f"Error extracting invoice data: {str(e)}")
        raise

def validate_extracted_data(data):
    """Validate extracted invoice data"""
    try:
        if not isinstance(data, dict):
            return False, "Data must be a dictionary"
        
        required_keys = ['header', 'line_items', 'summary']
        if not all(key in data for key in required_keys):
            return False, f"Missing required keys: {required_keys}"
        
        # Validate structure
        if not isinstance(data['header'], dict):
            return False, "Header must be a dictionary"
        
        if not isinstance(data['line_items'], list):
            return False, "Line items must be a list"
        
        if not isinstance(data['summary'], dict):
            return False, "Summary must be a dictionary"
        
        return True, "Valid"
    
    except Exception as e:
        return False, str(e)
