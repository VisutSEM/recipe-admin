import type { CompanyProfile, InvoiceData } from '../types/receipt';

export const defaultCompany: CompanyProfile = {
  logoBadge: 'NIN',
  companyKh: 'Nin Lighting Sound',
  companyEn: 'NIN LIGHTING SOUND',
  phone: '011 300 839',
  address: 'Vihear Chen Village, Svay Dangkum, Siem Reap, Cambodia',
  bankName: 'ABA',
  bankAccount: '009999230',
  accountName: '',
  showPromoBanner: true,
  promoTitle: 'Nin Lighting Sound',
  promoTagline: 'Professional Event Production & Equipment Rental',
  promoPriceTag: 'Quality Sound & Lighting Packages',
  services: [
    'Sound System & PA',
    'Live Band & Keyboard',
    'Stage Lighting',
    'DJ & Audio Mixing',
    'Low Fog & Effects',
    'Truss & Stage',
    'LED Screen',
    'Power Generator',
  ],
  footerNotice: '* Thank you for your business! Please review all items and quantities upon delivery.',
};

export const initialInvoiceData: InvoiceData = {
  invoiceNo: '056',
  date: new Date().toISOString().split('T')[0],
  customerName: 'Sok Vibol',
  phoneNumber: '096 9999 230',
  businessType: 'Wedding Reception & Event Production',
  eventLocation: 'Banteay Chas, Siem Reap',
  paymentMethod: 'ABA Transfer',
  items: [
    {
      id: 'item-1',
      description: 'JBL Line Array Sound System Package',
      qty: 1,
      unitPrice: 280,
      total: 280,
    },
    {
      id: 'item-2',
      description: 'Stage Lighting & Beam 380W Moving Head Set',
      qty: 1,
      unitPrice: 120,
      total: 120,
    },
    {
      id: 'item-3',
      description: 'Dry Ice Low Fog Machine Effect',
      qty: 2,
      unitPrice: 35,
      total: 70,
    },
  ],
  discount: 20,
  deposit: 150,
  note: 'Equipment setup starts at 1:00 PM. Includes 2 on-site audio and lighting technicians.',
  currency: 'USD',
  exchangeRate: 4100,
};

export const commonItemsSuggestions = [
  { name: 'JBL Sound System Package', price: 250 },
  { name: 'Beam & Par LED Lighting Set', price: 120 },
  { name: 'Low Fog Smoke Effect', price: 50 },
  { name: 'Live Band & Keyboard Set', price: 350 },
  { name: 'Power Generator 50kVA', price: 80 },
  { name: 'Wireless Microphone Shure', price: 25 },
  { name: 'Truss Stage 6x4m', price: 150 },
  { name: 'LED Screen P3 3x4m', price: 400 },
];
