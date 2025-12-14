#!/usr/bin/env python3
"""
Generate sample invoice PDFs for testing
"""

from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib.enums import TA_RIGHT, TA_LEFT, TA_CENTER
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak
from reportlab.lib import colors
from datetime import datetime, timedelta
import os

# Create samples directory
samples_dir = os.path.join(os.path.dirname(__file__), 'samples')
os.makedirs(samples_dir, exist_ok=True)

def create_invoice_template_1():
    """Template 1: Modern minimal design"""
    
    pdf_path = os.path.join(samples_dir, 'Invoice_Template1_TechCorp.pdf')
    doc = SimpleDocTemplate(pdf_path, pagesize=letter,
                           rightMargin=0.5*inch, leftMargin=0.5*inch,
                           topMargin=0.5*inch, bottomMargin=0.5*inch)
    
    styles = getSampleStyleSheet()
    story = []
    
    # Custom styles
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=24,
        textColor=colors.HexColor('#1a365d'),
        spaceAfter=6,
        fontName='Helvetica-Bold'
    )
    
    # Title
    story.append(Paragraph('INVOICE', title_style))
    story.append(Spacer(1, 0.2*inch))
    
    # Header info
    header_data = [
        ['INVOICE #: INV-2024-001', 'Invoice Date: 12/13/2024'],
        ['Order #: PO-001', 'Due Date: 01/12/2025']
    ]
    header_table = Table(header_data, colWidths=[3*inch, 3*inch])
    header_table.setStyle(TableStyle([
        ('FONTNAME', (0, 0), (-1, -1), 'Helvetica'),
        ('FONTSIZE', (0, 0), (-1, -1), 10),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(header_table)
    story.append(Spacer(1, 0.2*inch))
    
    # From/To
    from_to_data = [
        ['FROM:', 'TO:'],
        ['TechCorp Industries\n123 Innovation Drive\nSan Francisco, CA 94105\nphone: (555) 123-4567\nemail: sales@techcorp.com',
         'Acme Corporation\n456 Commerce Ave\nNew York, NY 10001\nAttn: John Smith\nphone: (555) 987-6543']
    ]
    from_to_table = Table(from_to_data, colWidths=[3*inch, 3*inch])
    from_to_table.setStyle(TableStyle([
        ('FONTNAME', (0, 0), (0, 0), 'Helvetica-Bold'),
        ('FONTNAME', (1, 0), (1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, -1), 9),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
    ]))
    story.append(from_to_table)
    story.append(Spacer(1, 0.2*inch))
    
    # Line items
    items_data = [
        ['Item #', 'Description', 'Qty', 'Unit', 'Unit Price', 'Amount'],
        ['PROD-001', 'Enterprise Software License', '2', 'license', '$5,000.00', '$10,000.00'],
        ['PROD-002', 'Implementation & Training', '40', 'hours', '$150.00', '$6,000.00'],
        ['PROD-003', 'First Year Support', '1', 'year', '$2,500.00', '$2,500.00']
    ]
    items_table = Table(items_data, colWidths=[0.8*inch, 2.5*inch, 0.6*inch, 0.6*inch, 1*inch, 1*inch])
    items_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#4a5568')),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, 0), 'CENTER'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, 0), 10),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
        ('GRID', (0, 0), (-1, -1), 1, colors.HexColor('#e2e8f0')),
        ('ALIGN', (2, 1), (-1, -1), 'RIGHT'),
        ('FONTNAME', (0, 1), (-1, -1), 'Helvetica'),
        ('FONTSIZE', (0, 1), (-1, -1), 9),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#f7fafc')])
    ]))
    story.append(items_table)
    story.append(Spacer(1, 0.15*inch))
    
    # Totals
    totals_data = [
        ['', '', 'Subtotal:', '$18,500.00'],
        ['', '', 'Tax (8%):', '$1,480.00'],
        ['', '', 'Shipping:', '$0.00'],
        ['', '', 'Total:', '$19,980.00']
    ]
    totals_table = Table(totals_data, colWidths=[2.4*inch, 1.4*inch, 1.2*inch, 1.5*inch])
    totals_table.setStyle(TableStyle([
        ('ALIGN', (2, 0), (3, 3), 'RIGHT'),
        ('FONTNAME', (2, 3), (3, 3), 'Helvetica-Bold'),
        ('FONTSIZE', (2, 3), (3, 3), 11),
        ('BACKGROUND', (2, 3), (3, 3), colors.HexColor('#f0f4f8')),
        ('TOPPADDING', (2, 3), (3, 3), 8),
        ('BOTTOMPADDING', (2, 3), (3, 3), 8),
        ('GRID', (2, 0), (3, 3), 1, colors.HexColor('#cbd5e0')),
        ('FONTNAME', (2, 0), (3, 2), 'Helvetica'),
        ('FONTSIZE', (2, 0), (3, 2), 9),
    ]))
    story.append(totals_table)
    story.append(Spacer(1, 0.2*inch))
    
    # Notes
    story.append(Paragraph('<b>Payment Terms:</b> Net 30', styles['Normal']))
    story.append(Spacer(1, 0.1*inch))
    story.append(Paragraph('<b>Notes:</b> Thank you for your business! Please make checks payable to TechCorp Industries.', styles['Normal']))
    
    doc.build(story)
    return pdf_path

def create_invoice_template_2():
    """Template 2: Traditional formal design"""
    
    pdf_path = os.path.join(samples_dir, 'Invoice_Template2_ManufactureLtd.pdf')
    doc = SimpleDocTemplate(pdf_path, pagesize=letter,
                           rightMargin=0.5*inch, leftMargin=0.5*inch,
                           topMargin=0.75*inch, bottomMargin=0.5*inch)
    
    styles = getSampleStyleSheet()
    story = []
    
    # Header
    header_data = [
        [Paragraph('<b>MANUFACTURE LTD</b><br/>Industrial Equipment Suppliers', styles['Normal']),
         Paragraph('<b>INVOICE</b>', styles['Heading2'])]
    ]
    header_table = Table(header_data, colWidths=[4*inch, 2.5*inch])
    header_table.setStyle(TableStyle([
        ('ALIGN', (0, 0), (0, 0), 'LEFT'),
        ('ALIGN', (1, 0), (1, 0), 'CENTER'),
        ('FONTNAME', (0, 0), (0, 0), 'Helvetica'),
        ('FONTSIZE', (0, 0), (0, 0), 12),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
    ]))
    story.append(header_table)
    story.append(Spacer(1, 0.15*inch))
    
    # Info box
    info_data = [
        ['Invoice No.', 'MFG-INV-5024', '', 'Invoice Date', '12/13/2024'],
        ['Order No.', 'PO-2024-5024', '', 'Due Date', '01/12/2025'],
        ['', '', '', 'Currency', 'USD']
    ]
    info_table = Table(info_data, colWidths=[1.2*inch, 1.3*inch, 0.5*inch, 1.2*inch, 1.3*inch])
    info_table.setStyle(TableStyle([
        ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
        ('FONTNAME', (3, 0), (3, -1), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, -1), 9),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.grey),
        ('BACKGROUND', (0, 0), (0, -1), colors.HexColor('#e8eef7')),
        ('BACKGROUND', (3, 0), (3, -1), colors.HexColor('#e8eef7')),
    ]))
    story.append(info_table)
    story.append(Spacer(1, 0.15*inch))
    
    # Addresses
    addr_data = [
        [Paragraph('<b>BILL TO:</b><br/>Skyline Manufacturing<br/>789 Industrial Parkway<br/>Chicago, IL 60601<br/>Contact: Sarah Williams<br/>Phone: (312) 555-0123',
                   styles['Normal']),
         Paragraph('<b>SHIP TO:</b><br/>Skyline Manufacturing<br/>789 Industrial Parkway<br/>Chicago, IL 60601',
                   styles['Normal'])]
    ]
    addr_table = Table(addr_data, colWidths=[3.25*inch, 3.25*inch])
    addr_table.setStyle(TableStyle([
        ('FONTSIZE', (0, 0), (-1, -1), 9),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(addr_table)
    story.append(Spacer(1, 0.15*inch))
    
    # Line items with more detail
    items_data = [
        ['SKU', 'Description', 'Qty', 'UOM', 'Unit Price', 'Tax %', 'Amount'],
        ['INV-HYD-001', 'Industrial Hydraulic Pump 5HP', '5', 'unit', '$2,500.00', '8%', '$13,500.00'],
        ['INV-MOT-002', 'Electric Motor 3-phase 10HP', '3', 'unit', '$1,200.00', '8%', '$3,888.00'],
        ['INV-VAL-001', 'Control Valve Assembly', '12', 'unit', '$450.00', '8%', '$5,832.00'],
        ['INV-LAB-001', 'Installation Labor', '16', 'hours', '$85.00', '0%', '$1,360.00'],
    ]
    items_table = Table(items_data, colWidths=[0.9*inch, 2.1*inch, 0.6*inch, 0.7*inch, 1*inch, 0.7*inch, 1*inch])
    items_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#2d3748')),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, 0), 'CENTER'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, 0), 9),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 10),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.grey),
        ('ALIGN', (2, 1), (-1, -1), 'RIGHT'),
        ('FONTSIZE', (0, 1), (-1, -1), 9),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#f7fafc')])
    ]))
    story.append(items_table)
    story.append(Spacer(1, 0.1*inch))
    
    # Summary
    summary_data = [
        ['Subtotal', '$24,580.00'],
        ['Sales Tax (8%)', '$1,966.40'],
        ['Shipping', '$250.00'],
        ['Total Due', '$26,796.40']
    ]
    summary_table = Table(summary_data, colWidths=[4*inch, 2*inch])
    summary_table.setStyle(TableStyle([
        ('ALIGN', (0, 0), (0, -1), 'RIGHT'),
        ('ALIGN', (1, 0), (1, -1), 'RIGHT'),
        ('FONTNAME', (0, 3), (1, 3), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 3), (1, 3), 11),
        ('BACKGROUND', (0, 3), (1, 3), colors.HexColor('#e8eef7')),
        ('GRID', (0, 3), (1, 3), 0.5, colors.grey),
        ('TOPPADDING', (0, 3), (1, 3), 8),
        ('BOTTOMPADDING', (0, 3), (1, 3), 8),
        ('FONTSIZE', (0, 0), (1, 2), 9),
    ]))
    story.append(summary_table)
    story.append(Spacer(1, 0.2*inch))
    
    # Footer
    footer = Paragraph(
        '<b>Payment Instructions:</b> Please remit payment via wire transfer or check. Bank details available upon request.<br/>' +
        '<b>Terms:</b> 2/10 Net 30 - 2% discount if paid within 10 days',
        styles['Normal']
    )
    story.append(footer)
    
    doc.build(story)
    return pdf_path

def create_invoice_template_3():
    """Template 3: Colorful creative design"""
    
    pdf_path = os.path.join(samples_dir, 'Invoice_Template3_DesignStudio.pdf')
    doc = SimpleDocTemplate(pdf_path, pagesize=letter,
                           rightMargin=0.5*inch, leftMargin=0.5*inch,
                           topMargin=0.5*inch, bottomMargin=0.5*inch)
    
    styles = getSampleStyleSheet()
    story = []
    
    # Creative header
    title_style = ParagraphStyle(
        'CreativeTitle',
        parent=styles['Heading1'],
        fontSize=28,
        textColor=colors.HexColor('#c026d3'),
        spaceAfter=2,
        fontName='Helvetica-Bold'
    )
    
    subtitle_style = ParagraphStyle(
        'Subtitle',
        parent=styles['Normal'],
        fontSize=11,
        textColor=colors.HexColor('#6b21a8'),
    )
    
    story.append(Paragraph('CREATIVE STUDIO INC', title_style))
    story.append(Paragraph('Design & Brand Solutions', subtitle_style))
    story.append(Spacer(1, 0.2*inch))
    
    # Details
    details_text = 'Invoice #: INV-DES-003824 | Date: 12/13/2024 | Due: 01/13/2025 | Order: PO-DAY-3824'
    story.append(Paragraph(details_text, styles['Normal']))
    story.append(Spacer(1, 0.2*inch))
    
    # Customer info
    cust_data = [
        ['Bill To:', 'Ship To:'],
        ['Bright Media LLC\n890 Creative Boulevard\nLos Angeles, CA 90001\nContact: Alex Rivera\nEmail: alex@brightmedia.com\nPhone: (213) 555-9876',
         'Bright Media LLC\n890 Creative Boulevard\nLos Angeles, CA 90001']
    ]
    cust_table = Table(cust_data, colWidths=[3.25*inch, 3.25*inch])
    cust_table.setStyle(TableStyle([
        ('FONTNAME', (0, 0), (1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, -1), 9),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('BACKGROUND', (0, 0), (1, 0), colors.HexColor('#f3e8ff')),
        ('TOPPADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(cust_table)
    story.append(Spacer(1, 0.15*inch))
    
    # Services
    services_data = [
        ['Service Code', 'Description', 'Units', 'Unit Price', 'Total'],
        ['DSN-BR-001', 'Brand Identity Development', '1', '$5,000.00', '$5,000.00'],
        ['DSN-LOGO-001', 'Logo Design (3 Concepts)', '1', '$2,500.00', '$2,500.00'],
        ['DSN-WEB-001', 'Website Design (5 Pages)', '1', '$4,000.00', '$4,000.00'],
        ['DSN-COPY-001', 'Copywriting & Content', '10', '$150.00', '$1,500.00'],
        ['DSN-REV-001', 'Revisions & Adjustments', '5', '$200.00', '$1,000.00'],
    ]
    services_table = Table(services_data, colWidths=[1.1*inch, 2.2*inch, 0.8*inch, 1.1*inch, 1.1*inch])
    services_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#c026d3')),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, 0), 'CENTER'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, 0), 10),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 10),
        ('GRID', (0, 0), (-1, -1), 1, colors.HexColor('#e9d5ff')),
        ('ALIGN', (2, 1), (-1, -1), 'RIGHT'),
        ('FONTSIZE', (0, 1), (-1, -1), 9),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#fdf2f8')])
    ]))
    story.append(services_table)
    story.append(Spacer(1, 0.1*inch))
    
    # Totals
    totals_data = [
        ['Subtotal:', '$14,000.00'],
        ['Sales Tax (9.5%):', '$1,330.00'],
        ['Total Due:', '$15,330.00'],
    ]
    totals_table = Table(totals_data, colWidths=[4.5*inch, 1.5*inch])
    totals_table.setStyle(TableStyle([
        ('ALIGN', (0, 0), (0, -1), 'RIGHT'),
        ('ALIGN', (1, 0), (1, -1), 'RIGHT'),
        ('FONTNAME', (0, 2), (1, 2), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 2), (1, 2), 12),
        ('BACKGROUND', (0, 2), (1, 2), colors.HexColor('#f3e8ff')),
        ('GRID', (0, 2), (1, 2), 1, colors.HexColor('#c026d3')),
        ('TOPPADDING', (0, 2), (1, 2), 8),
        ('BOTTOMPADDING', (0, 2), (1, 2), 8),
        ('FONTSIZE', (0, 0), (1, 1), 10),
    ]))
    story.append(totals_table)
    story.append(Spacer(1, 0.15*inch))
    
    # Footer
    footer_text = '<b>Thank you for choosing Creative Studio Inc!</b><br/>Questions? Contact: billing@creativestudio.com | Phone: (888) 555-1234<br/><b>Payment Terms:</b> Due upon receipt'
    story.append(Paragraph(footer_text, styles['Normal']))
    
    doc.build(story)
    return pdf_path

if __name__ == '__main__':
    print("Generating sample invoices...")
    
    try:
        pdf1 = create_invoice_template_1()
        print(f"✓ Created: {pdf1}")
        
        pdf2 = create_invoice_template_2()
        print(f"✓ Created: {pdf2}")
        
        pdf3 = create_invoice_template_3()
        print(f"✓ Created: {pdf3}")
        
        print("\nAll sample invoices created successfully!")
        print(f"Location: {samples_dir}")
    except ImportError as e:
        print(f"Error: Please install reportlab first:")
        print(f"  pip install reportlab")
    except Exception as e:
        print(f"Error creating invoices: {e}")
