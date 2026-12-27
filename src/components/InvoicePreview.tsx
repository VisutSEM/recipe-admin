import React from 'react';
import type { CompanyProfile, InvoiceData } from '../types/receipt';

interface InvoicePreviewProps {
  form: InvoiceData;
  company: CompanyProfile;
  qrImage: string | null;
  viewMode: 'mobile' | 'a4';
  receiptLang?: 'en' | 'km';
  printRef: React.RefObject<HTMLDivElement | null>;
  onUploadQrClick?: () => void;
}

const LABELS = {
  en: {
    promoTagline: 'Professional Event Production & Equipment Rental',
    promoPriceTag: 'Quality Sound & Lighting Packages',
    addressFallback: 'Vihear Chen Village, Svay Dangkum, Siem Reap, Cambodia',
    serviceType: 'Event / Service',
    date: 'Date',
    location: 'Venue / Location',
    paymentMethod: 'Payment Method',
    colNo: 'No.',
    colDesc: 'Description',
    colQty: 'Qty',
    colPrice: 'Price ($)',
    colTotal: 'Total ($)',
    emptyItems: 'No items added yet',
    uploadQr: 'Upload QR',
    scanToPay: 'Scan to Pay',
    noteLabel: 'Note:',
    summaryTitle: 'Summary',
    subtotal: 'Subtotal',
    discount: 'Discount',
    grandTotal: 'Total',
    deposit: 'Deposit',
    balanceDue: 'Balance Due',
    signDate: (d: string, m: string, y: number) => `Siem Reap, ${d}/${m}/${y}`,
    signLabel: 'Authorized Signature',
    footerFallback: '* Thank you for your business! Please review all items and quantities upon delivery.',
  },
  km: {
    promoTagline: 'យើងខ្ញុំមានទទួលរៀបចំដូចជា',
    promoPriceTag: '✨ តម្លៃសមរម្យ ✨',
    addressFallback: 'ភូមិវិហារចិន សង្កាត់ស្វាយដង្គំ ស្រុកសៀមរាប ខេត្តសៀមរាប',
    serviceType: 'ប្រភេទតន្រ្តី / សេវា',
    date: 'កាលបរិច្ឆេទ',
    location: 'ទីតាំងប្រគុំ',
    paymentMethod: 'វិធីសាស្ត្របង់ប្រាក់',
    colNo: 'ល.រ',
    colDesc: 'ការពិពណ៌នា / Description',
    colQty: 'ចំនួន',
    colPrice: 'តម្លៃ ($)',
    colTotal: 'សរុប ($)',
    emptyItems: 'មិនទាន់មានទំនិញ (No items added)',
    uploadQr: 'ផ្ទុក QR',
    scanToPay: 'Scan to Pay',
    noteLabel: 'កំណត់ចំណាំ:',
    summaryTitle: 'សង្ខេបសរុប',
    subtotal: 'សរុបរង (Subtotal)',
    discount: 'បញ្ចុះតម្លៃ (Discount)',
    grandTotal: 'លុយសរុប (Total)',
    deposit: 'លុយកក់ (Deposit)',
    balanceDue: 'លុយត្រូវបង់ (Balance Due)',
    signDate: (d: string, m: string, y: number) => `សៀមរាប, ថ្ងៃ ${d} ខែ ${m} ឆ្នាំ ${y}`,
    signLabel: 'ហត្ថលេខា និងឈ្មោះអ្នកទទួល',
    footerFallback: '* សូមអរគុណ! ព្រោះការទូទាត់ប្រាក់រួចហើយ ទំនិញមិនអាចផ្លាស់ប្ដូរបានទេ។',
  },
} as const;

export const InvoicePreview: React.FC<InvoicePreviewProps> = ({
  form,
  company,
  qrImage,
  viewMode,
  receiptLang = 'en',
  printRef,
  onUploadQrClick,
}) => {
  const t = LABELS[receiptLang];

  const formatCurrency = (val: number | string | undefined) => {
    if (val === undefined || val === null || val === '') return '-';
    const num = Number(val);
    if (isNaN(num)) return '-';
    return num.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const subtotal = form.items.reduce(
    (acc, item) => acc + (Number(item.total) || 0),
    0
  );
  const discountAmt = Number(form.discount) || 0;
  const depositAmt = Number(form.deposit) || 0;
  const grandTotal = Math.max(0, subtotal - discountAmt);
  const remainingBalance = grandTotal - depositAmt;

  const [yearStr, monthStr, dayStr] = (form.date || '').split('-');
  const day = dayStr ? parseInt(dayStr, 10) : 20;
  const month = monthStr ? parseInt(monthStr, 10) : 8;
  const year = yearStr ? parseInt(yearStr, 10) : 2026;
  const dayPad = String(day).padStart(2, '0');
  const monthPad = String(month).padStart(2, '0');
  const formattedDateStr = `${dayPad}/${monthPad}/${year}`;

  return (
    <div className={`preview-panel mode-${viewMode}`}>
      <div className="preview-label no-print">
        <span>Live Preview • {viewMode === 'mobile' ? 'Mobile Slip (390px)' : 'A4 Document'}</span>
      </div>

      <div
        className={`invoice ${viewMode === 'a4' ? 'invoice-a4' : 'invoice-mobile'}`}
        ref={printRef}
        id="invoice-print"
      >
        {/* Header Block */}
        <div className="inv-header">
          <div className="inv-logo-block">
            <div className="inv-logo-box">
              <span className="inv-logo-srm">{company.logoBadge || 'NIN'}</span>
              <span className="inv-logo-sub">{company.companyEn || 'NIN LIGHTING SOUND'}</span>
            </div>
            <div className="inv-company-info">
              <div className="inv-company-kh">{company.companyKh || 'Nin Lighting Sound'}</div>
              <div className="inv-company-en">{company.companyEn || 'NIN LIGHTING SOUND'}</div>
            </div>
          </div>
          <div className="inv-title-block">
            <div className="inv-title">INVOICE</div>
          </div>
        </div>

        {/* Promo Banner */}
        {company.showPromoBanner && (
          <div className="inv-promo-banner">
            <div className="inv-promo-title">{company.promoTitle || 'Nin Lighting Sound'}</div>
            <div className="inv-promo-tagline">{company.promoTagline || t.promoTagline}</div>
            <div className="inv-promo-services">
              {company.services.map((srv, idx) => (
                <span key={idx} className="inv-promo-service">
                  {srv}
                </span>
              ))}
            </div>
            <div className="inv-promo-price">{company.promoPriceTag || t.promoPriceTag}</div>
            <div className="inv-promo-contact">
              <span>📞</span>
              <span className="inv-promo-phone">{company.phone || '011 300 839'}</span>
            </div>
          </div>
        )}

        {/* Contact Details & Metadata */}
        <div className="inv-contact">
          <div className="inv-contact-left">
            <div>
              <span className="contact-icon">📞</span> {company.phone || '011 300 839'}
            </div>
            <div className="inv-contact-address">
              <span className="contact-icon">📍</span> {company.address || t.addressFallback}
            </div>
            {(company.bankAccount || company.bankName || company.accountName) && (
              <div>
                <span className="contact-icon">🏦</span>{' '}
                {company.bankName ? `${company.bankName}: ` : 'Bank: '}
                {company.bankAccount || '___________'}
                {company.accountName ? ` (${company.accountName})` : ''}
              </div>
            )}
          </div>
          <div className="inv-meta">
            <div className="inv-meta-row">
              <span className="inv-meta-label">Invoice No</span>
              <span className="inv-meta-dots">:</span>
              <span className="inv-meta-value inv-no">{form.invoiceNo || '___'}</span>
            </div>
            <div className="inv-meta-row">
              <span className="inv-meta-label">Customer Name</span>
              <span className="inv-meta-dots">:</span>
              <span className="inv-meta-value">{form.customerName || '___________'}</span>
            </div>
            <div className="inv-meta-row">
              <span className="inv-meta-label">Phone Number</span>
              <span className="inv-meta-dots">:</span>
              <span className="inv-meta-value">{form.phoneNumber || '___________'}</span>
            </div>
          </div>
        </div>

        {/* Event / Service Info Table */}
        {(form.businessType || form.date || form.eventLocation || form.paymentMethod) && (
          <div className="inv-info-table">
            {form.businessType && (
              <div className="inv-info-row">
                <div className="inv-info-cell label-cell">{t.serviceType}</div>
                <div className="inv-info-cell value-cell">{form.businessType}</div>
              </div>
            )}
            {form.date && (
              <div className="inv-info-row">
                <div className="inv-info-cell label-cell">{t.date}</div>
                <div className="inv-info-cell value-cell">{formattedDateStr}</div>
              </div>
            )}
            {form.eventLocation && (
              <div className="inv-info-row">
                <div className="inv-info-cell label-cell">{t.location}</div>
                <div className="inv-info-cell value-cell">{form.eventLocation}</div>
              </div>
            )}
            {form.paymentMethod && (
              <div className="inv-info-row">
                <div className="inv-info-cell label-cell">{t.paymentMethod}</div>
                <div className="inv-info-cell value-cell">{form.paymentMethod}</div>
              </div>
            )}
          </div>
        )}

        {/* Line Items Table */}
        <table className="inv-items-table">
          <thead>
            <tr>
              <th className="col-no">{t.colNo}</th>
              <th className="col-desc">{t.colDesc}</th>
              <th className="col-qty">{t.colQty}</th>
              <th className="col-price">{t.colPrice}</th>
              <th className="col-total">{t.colTotal}</th>
            </tr>
          </thead>
          <tbody>
            {form.items.length === 0 ? (
              <tr className="empty-row">
                <td className="col-no">-</td>
                <td className="col-desc" style={{ color: '#aaa', fontStyle: 'italic' }}>
                  {t.emptyItems}
                </td>
                <td className="col-qty">-</td>
                <td className="col-price">-</td>
                <td className="col-total">-</td>
              </tr>
            ) : (
              form.items.map((item, idx) => (
                <tr key={item.id || idx}>
                  <td className="col-no">{idx + 1}</td>
                  <td className="col-desc">{item.description || '-'}</td>
                  <td className="col-qty">{item.qty || '-'}</td>
                  <td className="col-price">{formatCurrency(item.unitPrice)}</td>
                  <td className="col-total">{formatCurrency(item.total)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Invoice Footer Area */}
        <div className="inv-footer">
          <div className="inv-footer-left">
            {/* Simple QR */}
            <div className="simple-qr-box">
              {qrImage ? (
                <img src={qrImage} alt="QR Code" className="simple-qr-img" />
              ) : (
                <label
                  htmlFor="qr-upload-input"
                  className="simple-qr-upload-prompt no-print"
                  onClick={onUploadQrClick}
                  title="Upload Bank QR Code"
                >
                  <div className="simple-qr-upload-prompt-icon">📷</div>
                  <div className="simple-qr-upload-prompt-text">{t.uploadQr}</div>
                  <span className="simple-qr-upload-sub">{t.scanToPay}</span>
                </label>
              )}
            </div>

            {form.note && (
              <div className="inv-note">
                <strong>* {t.noteLabel}</strong> {form.note}
              </div>
            )}
          </div>

          <div className="inv-summary">
            <div className="inv-summary-title">{t.summaryTitle}</div>
            <div className="inv-summary-row">
              <span>{t.subtotal}</span>
              <span>${formatCurrency(subtotal)}</span>
            </div>
            {discountAmt > 0 && (
              <div className="inv-summary-row discount">
                <span>{t.discount}</span>
                <span>-${formatCurrency(discountAmt)}</span>
              </div>
            )}
            <div className="inv-summary-row grand">
              <span>{t.grandTotal}</span>
              <span>${formatCurrency(grandTotal)}</span>
            </div>
            <div className="inv-summary-row">
              <span>{t.deposit}</span>
              <span>${formatCurrency(depositAmt)}</span>
            </div>
            <div className="inv-summary-row balance-due">
              <span>{t.balanceDue}</span>
              <span>${formatCurrency(remainingBalance)}</span>
            </div>

            <div className="inv-sign-block">
              <p>{t.signDate(dayPad, monthPad, year)}</p>
              <p className="sign-label">{t.signLabel}</p>
              <div className="sign-line"></div>
            </div>
          </div>
        </div>

        {/* Bottom Guarantee / Notice */}
        <div className="inv-footer-note">
          {company.footerNotice || t.footerFallback}
        </div>
      </div>
    </div>
  );
};
