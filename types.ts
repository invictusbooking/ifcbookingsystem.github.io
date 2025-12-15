export enum UserRole {
  ADMIN = 'ADMIN',
  CUSTOMER = 'CUSTOMER',
  GUEST = 'GUEST',
}

export enum BookingStatus {
  PENDING = 'Pending',
  CONFIRMED = 'Confirmed',
  CANCELLED = 'Cancelled',
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  imageUrl: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  contactNumber: string;
  address: string;
  location?: {
    lat: number;
    lng: number;
  };
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  items: CartItem[];
  totalPrice: number;
  status: BookingStatus;
  createdAt: string; // ISO Date string
  receiptId?: string;
}

export interface Receipt {
  id: string;
  bookingId: string;
  generatedAt: string;
  totalAmount: number;
  items: {
    productName: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}