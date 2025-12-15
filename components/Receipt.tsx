import React from 'react';
import { Booking, Product } from '../types';
import { Printer } from 'lucide-react';
import { Button } from './Button';
import { LOGO_URL } from '../constants';

interface ReceiptProps {
  booking: Booking;
  products: Product[];
  onClose?: () => void;
}

export const Receipt: React.FC<ReceiptProps> = ({ booking, products, onClose }) => {
  const getProductDetails = (id: string) => products.find(p => p.id === id);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white p-8 max-w-2xl mx-auto shadow-sm border border-slate-200" id="receipt-print">
      <div className="text-center border-b pb-6 mb-6">
        <img src={LOGO_URL} alt="Invictus Food Product Corp" className="h-20 mx-auto mb-4 object-contain" />
        <p className="text-xs text-slate-400 mt-2">Brgy. Del Rosario, City of San Fernando Pampanga</p>
        <p className="text-xs text-slate-400">VAT Reg TIN: 000-123-456-789</p>
      </div>

      <div className="flex justify-between mb-8">
        <div>
          <p className="text-xs text-slate-500 uppercase font-semibold">Bill To</p>
          <p className="font-medium text-slate-900 text-lg">{booking.customerName}</p>
          <p className="text-sm text-slate-600">Customer ID: {booking.customerId}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500 uppercase font-semibold">Receipt Info</p>
          <p className="text-sm text-slate-600">Receipt #: <span className="font-mono font-medium">{booking.receiptId || `REC-${booking.id.split('-')[1]}`}</span></p>
          <p className="text-sm text-slate-600">Date: {new Date(booking.createdAt).toLocaleDateString()}</p>
          <div className="mt-2 inline-block px-2 py-1 bg-green-100 text-green-800 text-xs font-bold rounded uppercase">
            {booking.status}
          </div>
        </div>
      </div>

      <table className="w-full mb-8">
        <thead>
          <tr className="border-b border-slate-300 text-left text-xs uppercase text-slate-500">
            <th className="py-2">Item</th>
            <th className="py-2 text-right">Qty</th>
            <th className="py-2 text-right">Unit Price</th>
            <th className="py-2 text-right">Amount</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {booking.items.map((item, idx) => {
            const product = getProductDetails(item.productId);
            if (!product) return null;
            return (
              <tr key={idx} className="border-b border-slate-100">
                <td className="py-3 font-medium text-slate-800">{product.name}</td>
                <td className="py-3 text-right">{item.quantity}</td>
                <td className="py-3 text-right">₱{product.price.toLocaleString()}</td>
                <td className="py-3 text-right font-medium">₱{(product.price * item.quantity).toLocaleString()}</td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={3} className="pt-4 text-right font-semibold text-slate-900">Total Amount</td>
            <td className="pt-4 text-right font-bold text-xl text-blue-900">₱{booking.totalPrice.toLocaleString()}</td>
          </tr>
        </tfoot>
      </table>

      <div className="border-t-2 border-slate-100 pt-6 text-center text-xs text-slate-400">
        <p>This serves as your official receipt.</p>
        <p>Thank you for doing business with Invictus Food Product Corp.</p>
      </div>

      <div className="mt-8 flex justify-end gap-3 print:hidden">
        {onClose && (
            <Button variant="outline" onClick={onClose}>Close</Button>
        )}
        <Button variant="secondary" onClick={handlePrint} className="gap-2">
          <Printer size={16} /> Print / Save PDF
        </Button>
      </div>

      <style>{`
        @media print {
          /* Hide everything initially */
          body * {
            visibility: hidden;
          }

          /* Ensure receipt content is visible */
          #receipt-print, 
          #receipt-print * {
            visibility: visible;
          }

          /* Position receipt to take up the full page, overriding modal styles */
          #receipt-print {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 20px;
            background: white;
            border: none;
            box-shadow: none;
            z-index: 9999;
            color: black;
          }

          /* Hide UI elements within the receipt */
          .print\\:hidden {
            display: none !important;
          }
          
          /* Ensure images and colors print accurately */
          img {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          
          /* Reset page margins */
          @page {
            size: auto;
            margin: 0.5cm;
          }
        }
      `}</style>
    </div>
  );
};