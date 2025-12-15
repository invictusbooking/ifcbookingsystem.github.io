import React, { useState, useMemo, useEffect, useRef } from 'react';
import { UserRole, Product, Booking, BookingStatus, CartItem, Customer } from './types';
import { INITIAL_PRODUCTS, INITIAL_BOOKINGS, INITIAL_CUSTOMERS, LOGO_URL } from './constants';
import { Button } from './components/Button';
import { Input } from './components/Input';
import { Modal } from './components/Modal';
import { Receipt } from './components/Receipt';
import { ChatBot } from './components/ChatBot';
import { 
  ShoppingBag, 
  LayoutDashboard, 
  LogOut, 
  Package, 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Edit, 
  CheckCircle, 
  XCircle,
  Menu,
  FileText,
  Search,
  Eye,
  Upload,
  Users,
  MapPin,
  Map as MapIcon,
  Navigation
} from 'lucide-react';

// --- MAP PICKER COMPONENT ---

const MapPicker = ({ location, onLocationSelect }: { location?: { lat: number, lng: number } | null, onLocationSelect: (lat: number, lng: number) => void }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markerRef = useRef<any>(null);

  // Init map
  useEffect(() => {
    const L = (window as any).L;
    if (!L || !mapContainerRef.current) return;

    if (mapInstanceRef.current) return; // Prevent double initialization

    try {
      // Initialize map centered on City of San Fernando, Pampanga
      const map = L.map(mapContainerRef.current).setView([15.0286, 120.6894], 13); 
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap'
      }).addTo(map);

      map.on('click', (e: any) => {
          onLocationSelect(e.latlng.lat, e.latlng.lng);
      });

      mapInstanceRef.current = map;
      
      // Fix default marker icon issue in Leaflet
      // Only do this once globally if possible, but safe here too if checked
      if (!L.Icon.Default.prototype._getIconUrl_fixed) {
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
            iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
            iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
            shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
        });
        L.Icon.Default.prototype._getIconUrl_fixed = true;
      }
    } catch (err) {
      console.error("Error initializing map:", err);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markerRef.current = null;
      }
    };
  }, []);

  // Update marker and view when location prop changes
  useEffect(() => {
      const L = (window as any).L;
      if (!L || !mapInstanceRef.current) return;

      if (location) {
          if (markerRef.current) {
              markerRef.current.setLatLng([location.lat, location.lng]);
          } else {
              markerRef.current = L.marker([location.lat, location.lng]).addTo(mapInstanceRef.current);
          }
          // Center map on location
          mapInstanceRef.current.setView([location.lat, location.lng], 15);
      } else {
          // If location is cleared
          if (markerRef.current) {
              mapInstanceRef.current.removeLayer(markerRef.current);
              markerRef.current = null;
          }
      }
      
      // Invalidate size in case of modal transition or resize
      setTimeout(() => mapInstanceRef.current?.invalidateSize(), 200);

  }, [location]);

  return <div ref={mapContainerRef} className="h-64 w-full rounded-lg border border-slate-300 relative z-0" />;
};


// --- MAIN APP COMPONENT ---

function App() {
  const [currentUser, setCurrentUser] = useState<{ role: UserRole; name: string; id: string } | null>(null);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  
  // -- ADMIN STATE --
  const [activeAdminView, setActiveAdminView] = useState<'dashboard' | 'products' | 'customers'>('dashboard');
  
  // Product State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState<Partial<Product>>({});
  const [productSearchTerm, setProductSearchTerm] = useState('');

  // Customer State
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [customerForm, setCustomerForm] = useState<Partial<Customer>>({});
  const [customerSearchTerm, setCustomerSearchTerm] = useState('');

  // -- LOGIN STATE --
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isAdminLoginModalOpen, setIsAdminLoginModalOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // -- CUSTOMER STATE --
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [viewingReceiptBooking, setViewingReceiptBooking] = useState<Booking | null>(null);
  const [viewingDetailsBooking, setViewingDetailsBooking] = useState<Booking | null>(null);

  // -- HELPERS --
  const formatPHP = (amount: number) => `₱${amount.toLocaleString()}`;

  const calculateTotal = (items: CartItem[]) => {
    return items.reduce((sum, item) => {
      const p = products.find(prod => prod.id === item.productId);
      return sum + (p ? p.price * item.quantity : 0);
    }, 0);
  };

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            setCustomerForm(prev => ({
                ...prev,
                location: {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                }
            }));
        }, (error) => {
            // Ensure we log the error string, not the object, to avoid [object Object] alerts if used there
            console.error(error);
            alert('Unable to retrieve your location. Please check browser permissions.');
        });
    } else {
        alert('Geolocation is not supported by this browser.');
    }
  };

  // -- AUTH --
  const handleAdminLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === 'Dangerzone10') {
      setCurrentUser({
        role: UserRole.ADMIN,
        name: 'Admin User',
        id: 'admin-1'
      });
      setIsAdminLoginModalOpen(false);
      setAdminPassword('');
      setLoginError('');
    } else {
      setLoginError('Incorrect password. Please try again.');
    }
  };

  const handleCustomerLogin = (customer: Customer) => {
    setCurrentUser({
      role: UserRole.CUSTOMER,
      name: customer.name,
      id: customer.id
    });
    setIsLoginModalOpen(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCart([]);
    setIsCartOpen(false);
    setActiveAdminView('dashboard');
  };

  // -- ADMIN HANDLERS (PRODUCTS) --
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price) return;

    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? { ...p, ...productForm } as Product : p));
    } else {
      const newProduct: Product = {
        id: Date.now().toString(),
        name: productForm.name!,
        price: Number(productForm.price),
        category: productForm.category || 'General',
        description: productForm.description || '',
        imageUrl: productForm.imageUrl || `https://picsum.photos/400/300?random=${Date.now()}`
      };
      setProducts(prev => [...prev, newProduct]);
    }
    setIsProductModalOpen(false);
    setEditingProduct(null);
    setProductForm({});
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProductForm(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  // -- ADMIN HANDLERS (CUSTOMERS) --
  const handleSaveCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerForm.name || !customerForm.email) return;

    if (editingCustomer) {
      setCustomers(prev => prev.map(c => c.id === editingCustomer.id ? { ...c, ...customerForm } as Customer : c));
    } else {
      const newCustomer: Customer = {
        id: `cust-${Date.now()}`,
        name: customerForm.name!,
        email: customerForm.email!,
        contactNumber: customerForm.contactNumber || '',
        address: customerForm.address || '',
        location: customerForm.location
      };
      setCustomers(prev => [...prev, newCustomer]);
    }
    setIsCustomerModalOpen(false);
    setEditingCustomer(null);
    setCustomerForm({});
  };

  const handleDeleteCustomer = (id: string) => {
    if (confirm('Are you sure you want to delete this customer? This will not delete their bookings.')) {
      setCustomers(prev => prev.filter(c => c.id !== id));
    }
  };


  // -- BOOKING HANDLERS --
  const handleBookingStatusChange = (bookingId: string, status: BookingStatus) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        // If becoming confirmed, ensure receipt ID exists
        const updates: Partial<Booking> = { status };
        if (status === BookingStatus.CONFIRMED && !b.receiptId) {
          updates.receiptId = `R-${Date.now().toString().slice(-6)}`;
        }
        return { ...b, ...updates };
      }
      return b;
    }));
  };

  // -- CUSTOMER HANDLERS --
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item => item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { productId: product.id, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const updateCartQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
        if (item.productId === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
    }));
  };

  const handleCreateBooking = () => {
    if (cart.length === 0 || !currentUser) return;

    const newBooking: Booking = {
      id: `B-${Date.now()}`,
      customerId: currentUser.id,
      customerName: currentUser.name,
      items: [...cart],
      totalPrice: calculateTotal(cart),
      status: BookingStatus.PENDING,
      createdAt: new Date().toISOString()
    };

    setBookings(prev => [newBooking, ...prev]);
    setCart([]);
    setIsCartOpen(false);
    alert('Booking Created Successfully! Check My Bookings.');
  };

  const handleCancelBooking = (bookingId: string) => {
    if (confirm('Are you sure you want to cancel this booking?')) {
      handleBookingStatusChange(bookingId, BookingStatus.CANCELLED);
    }
  };
  
  const handleEditPendingBooking = (booking: Booking) => {
      if(booking.status !== BookingStatus.PENDING) return;
      setCart(booking.items);
      setIsCartOpen(true);
      setBookings(prev => prev.filter(b => b.id !== booking.id));
  };


  // --- VIEWS ---

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-blue-900 p-8 text-center flex flex-col items-center justify-center">
             <img src={LOGO_URL} alt="Invictus Food Product Corp" className="h-24 w-auto object-contain mb-4" />
          </div>
          <div className="p-8 space-y-4">
            <h2 className="text-center text-lg font-medium text-slate-700">Select Portal</h2>
            <Button onClick={() => setIsAdminLoginModalOpen(true)} className="w-full justify-center py-4 text-lg" variant="primary">
              Admin Login
            </Button>
            <Button onClick={() => setIsLoginModalOpen(true)} className="w-full justify-center py-4 text-lg" variant="outline">
              Customer Portal
            </Button>
          </div>
        </div>

        {/* Customer Selection Modal */}
        <Modal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} title="Select Customer Account">
           <div className="space-y-2">
              <p className="text-sm text-slate-500 mb-4">Select an existing customer to log in as.</p>
              {customers.map(c => (
                <button 
                  key={c.id}
                  onClick={() => handleCustomerLogin(c)}
                  className="w-full p-4 text-left border rounded-lg hover:bg-slate-50 hover:border-blue-500 transition-colors group"
                >
                   <div className="flex justify-between items-center">
                     <div>
                       <div className="font-medium text-slate-900 group-hover:text-blue-600">{c.name}</div>
                       <div className="text-sm text-slate-500">{c.email}</div>
                     </div>
                     {c.location && <MapPin className="text-slate-400" size={16} />}
                   </div>
                </button>
              ))}
              {customers.length === 0 && (
                 <p className="text-center text-slate-400 py-4">No customers found. Please ask admin to add one.</p>
              )}
           </div>
        </Modal>

        {/* Admin Login Modal */}
        <Modal isOpen={isAdminLoginModalOpen} onClose={() => setIsAdminLoginModalOpen(false)} title="Admin Access">
           <form onSubmit={handleAdminLoginSubmit} className="space-y-4">
              <p className="text-sm text-slate-500">Please enter the administrator password to continue.</p>
              <Input 
                type="password" 
                placeholder="Password" 
                label="Admin Password"
                value={adminPassword} 
                onChange={e => {
                  setAdminPassword(e.target.value);
                  setLoginError('');
                }}
                error={loginError}
                autoFocus
              />
              <div className="flex justify-end pt-2">
                <Button type="submit">Login</Button>
              </div>
           </form>
        </Modal>
      </div>
    );
  }

  // --- ADMIN PANEL ---
  if (currentUser.role === UserRole.ADMIN) {
    const totalSales = bookings
      .filter(b => b.status !== BookingStatus.CANCELLED)
      .reduce((acc, curr) => acc + curr.totalPrice, 0);

    const filteredProducts = products.filter(product => 
      product.name.toLowerCase().includes(productSearchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(productSearchTerm.toLowerCase())
    );
    
    const filteredCustomers = customers.filter(c => 
      c.name.toLowerCase().includes(customerSearchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(customerSearchTerm.toLowerCase())
    );

    return (
      <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex-shrink-0">
          <div className="p-6 flex justify-center">
             <img src={LOGO_URL} alt="Invictus Admin" className="h-16 w-auto object-contain" />
          </div>
          <nav className="px-4 space-y-2">
            <button 
              onClick={() => setActiveAdminView('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeAdminView === 'dashboard' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50'}`}
            >
              <LayoutDashboard size={20} /> Dashboard
            </button>
            <button 
              onClick={() => setActiveAdminView('products')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeAdminView === 'products' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50'}`}
            >
              <Package size={20} /> Products
            </button>
            <button 
              onClick={() => setActiveAdminView('customers')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeAdminView === 'customers' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50'}`}
            >
              <Users size={20} /> Customers
            </button>
          </nav>
          <div className="absolute bottom-0 w-full md:w-64 p-4">
            <Button variant="danger" className="w-full gap-2" onClick={handleLogout}>
              <LogOut size={16} /> Logout
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto h-screen">
          
          {/* DASHBOARD VIEW */}
          {activeAdminView === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <p className="text-sm text-slate-500 font-medium uppercase">Total Sales</p>
                  <h3 className="text-3xl font-bold text-slate-900 mt-2">{formatPHP(totalSales)}</h3>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <p className="text-sm text-slate-500 font-medium uppercase">Total Bookings</p>
                  <h3 className="text-3xl font-bold text-slate-900 mt-2">{bookings.length}</h3>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <p className="text-sm text-slate-500 font-medium uppercase">Pending Orders</p>
                  <h3 className="text-3xl font-bold text-orange-600 mt-2">{bookings.filter(b => b.status === BookingStatus.PENDING).length}</h3>
                </div>
              </div>

              {/* Booking Management */}
              <section>
                <h2 className="text-xl font-bold text-slate-800 mb-4">Recent Bookings</h2>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left whitespace-nowrap">
                      <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                          <th className="px-6 py-4 text-sm font-semibold text-slate-700">ID</th>
                          <th className="px-6 py-4 text-sm font-semibold text-slate-700">Customer</th>
                          <th className="px-6 py-4 text-sm font-semibold text-slate-700">Date</th>
                          <th className="px-6 py-4 text-sm font-semibold text-slate-700">Total</th>
                          <th className="px-6 py-4 text-sm font-semibold text-slate-700">Status</th>
                          <th className="px-6 py-4 text-sm font-semibold text-slate-700 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {bookings.map(booking => (
                          <tr key={booking.id} className="hover:bg-slate-50">
                            <td className="px-6 py-4 text-sm text-slate-600">{booking.id}</td>
                            <td className="px-6 py-4 text-sm font-medium text-slate-900">{booking.customerName}</td>
                            <td className="px-6 py-4 text-sm text-slate-500">{new Date(booking.createdAt).toLocaleDateString()}</td>
                            <td className="px-6 py-4 text-sm font-bold text-slate-900">{formatPHP(booking.totalPrice)}</td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                booking.status === BookingStatus.CONFIRMED ? 'bg-green-100 text-green-800' :
                                booking.status === BookingStatus.CANCELLED ? 'bg-red-100 text-red-800' :
                                'bg-yellow-100 text-yellow-800'
                              }`}>
                                {booking.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right flex items-center justify-end gap-2">
                               <button 
                                 onClick={() => setViewingReceiptBooking(booking)}
                                 className="text-slate-400 hover:text-blue-600"
                                 title="View Receipt"
                               >
                                 <FileText size={18} />
                               </button>
                               {booking.status === BookingStatus.PENDING && (
                                 <>
                                   <button 
                                    onClick={() => handleBookingStatusChange(booking.id, BookingStatus.CONFIRMED)}
                                    className="text-green-600 hover:text-green-800"
                                    title="Confirm"
                                   >
                                     <CheckCircle size={18} />
                                   </button>
                                   <button 
                                    onClick={() => handleBookingStatusChange(booking.id, BookingStatus.CANCELLED)}
                                    className="text-red-600 hover:text-red-800"
                                    title="Cancel"
                                   >
                                     <XCircle size={18} />
                                   </button>
                                 </>
                               )}
                               {booking.status === BookingStatus.CONFIRMED && (
                                 <button 
                                  onClick={() => handleBookingStatusChange(booking.id, BookingStatus.CANCELLED)}
                                  className="text-red-600 hover:text-red-800 text-xs border border-red-200 px-2 py-1 rounded"
                                 >
                                   Cancel Order
                                 </button>
                               )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* PRODUCTS VIEW */}
          {activeAdminView === 'products' && (
             <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h2 className="text-xl font-bold text-slate-800">Product Management</h2>
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-initial">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        placeholder="Search products..."
                        value={productSearchTerm}
                        onChange={(e) => setProductSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
                      />
                    </div>
                    <Button onClick={() => { setEditingProduct(null); setProductForm({}); setIsProductModalOpen(true); }} className="gap-2 whitespace-nowrap">
                      <Plus size={16} /> Add Product
                    </Button>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-4 font-semibold text-slate-700 text-sm">Product</th>
                        <th className="px-6 py-4 font-semibold text-slate-700 text-sm">Category</th>
                        <th className="px-6 py-4 font-semibold text-slate-700 text-sm">Price</th>
                        <th className="px-6 py-4 font-semibold text-slate-700 text-sm text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredProducts.map(product => (
                        <tr key={product.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                               {product.imageUrl && (
                                  <img src={product.imageUrl} alt={product.name} className="h-10 w-10 rounded object-cover border border-slate-100 bg-slate-50" />
                               )}
                               <div>
                                  <div className="font-medium text-slate-900">{product.name}</div>
                                  <div className="text-xs text-slate-500 truncate max-w-xs">{product.description}</div>
                               </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600">{product.category}</td>
                          <td className="px-6 py-4 text-sm font-medium text-slate-900">{formatPHP(product.price)}</td>
                          <td className="px-6 py-4 text-right space-x-2">
                            <button onClick={() => { setEditingProduct(product); setProductForm(product); setIsProductModalOpen(true); }} className="text-blue-600 hover:text-blue-800 p-1">
                              <Edit size={18} />
                            </button>
                            <button onClick={() => handleDeleteProduct(product.id)} className="text-red-600 hover:text-red-800 p-1">
                              <Trash2 size={18} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
             </div>
          )}

          {/* CUSTOMERS VIEW */}
          {activeAdminView === 'customers' && (
             <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h2 className="text-xl font-bold text-slate-800">Customer Management</h2>
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-initial">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        placeholder="Search customers..."
                        value={customerSearchTerm}
                        onChange={(e) => setCustomerSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
                      />
                    </div>
                    <Button onClick={() => { setEditingCustomer(null); setCustomerForm({}); setIsCustomerModalOpen(true); }} className="gap-2 whitespace-nowrap">
                      <Plus size={16} /> Add Customer
                    </Button>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-4 font-semibold text-slate-700 text-sm">Customer</th>
                        <th className="px-6 py-4 font-semibold text-slate-700 text-sm">Contact</th>
                        <th className="px-6 py-4 font-semibold text-slate-700 text-sm">Address</th>
                        <th className="px-6 py-4 font-semibold text-slate-700 text-sm text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredCustomers.map(customer => (
                        <tr key={customer.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <div>
                                <div className="font-medium text-slate-900">{customer.name}</div>
                                <div className="text-xs text-slate-500">{customer.email}</div>
                              </div>
                              {customer.location && (
                                <a 
                                  href={`https://www.google.com/maps/search/?api=1&query=${customer.location.lat},${customer.location.lng}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-blue-500 hover:text-blue-700"
                                  title="View on Maps"
                                >
                                  <MapPin size={16} />
                                </a>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600">{customer.contactNumber}</td>
                          <td className="px-6 py-4 text-sm text-slate-600 max-w-xs truncate">{customer.address}</td>
                          <td className="px-6 py-4 text-right space-x-2">
                            <button onClick={() => { setEditingCustomer(customer); setCustomerForm(customer); setIsCustomerModalOpen(true); }} className="text-blue-600 hover:text-blue-800 p-1">
                              <Edit size={18} />
                            </button>
                            <button onClick={() => handleDeleteCustomer(customer.id)} className="text-red-600 hover:text-red-800 p-1">
                              <Trash2 size={18} />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {filteredCustomers.length === 0 && (
                        <tr>
                          <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                            No customers found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
             </div>
          )}

          {/* Edit Product Modal */}
          <Modal
            isOpen={isProductModalOpen}
            onClose={() => setIsProductModalOpen(false)}
            title={editingProduct ? "Edit Product" : "Add New Product"}
          >
            <form onSubmit={handleSaveProduct} className="space-y-4">
              <Input 
                label="Product Name" 
                value={productForm.name || ''} 
                onChange={e => setProductForm({...productForm, name: e.target.value})} 
                required 
              />
              <div className="grid grid-cols-2 gap-4">
                <Input 
                  label="Price (₱)" 
                  type="number" 
                  value={productForm.price || ''} 
                  onChange={e => setProductForm({...productForm, price: parseFloat(e.target.value)})} 
                  required 
                />
                <Input 
                  label="Category" 
                  value={productForm.category || ''} 
                  onChange={e => setProductForm({...productForm, category: e.target.value})} 
                />
              </div>
              <Input 
                label="Description" 
                value={productForm.description || ''} 
                onChange={e => setProductForm({...productForm, description: e.target.value})} 
              />
              
              {/* Image Upload Section */}
              <div className="space-y-1">
                <label className="block text-sm font-medium text-slate-700">Product Image</label>
                <div className="flex items-start gap-4">
                   <div className="h-20 w-20 bg-slate-100 rounded-lg border border-slate-200 overflow-hidden flex-shrink-0 flex items-center justify-center">
                      {productForm.imageUrl ? (
                        <img src={productForm.imageUrl} alt="Preview" className="h-full w-full object-cover" />
                      ) : (
                        <span className="text-xs text-slate-400">No image</span>
                      )}
                   </div>
                   <div className="flex-1 space-y-2">
                      <div className="relative">
                        <input 
                           type="file" 
                           id="file-upload" 
                           accept="image/*" 
                           className="hidden" 
                           onChange={handleImageUpload} 
                        />
                        <label 
                          htmlFor="file-upload" 
                          className="inline-flex items-center justify-center px-4 py-2 border border-slate-300 shadow-sm text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 cursor-pointer w-full transition-colors"
                        >
                          <Upload className="mr-2 h-4 w-4" /> Upload Photo
                        </label>
                      </div>
                      <Input 
                        placeholder="Or enter image URL..." 
                        value={productForm.imageUrl || ''} 
                        onChange={e => setProductForm({...productForm, imageUrl: e.target.value})} 
                      />
                   </div>
                </div>
              </div>

              <div className="flex justify-end pt-4 gap-2">
                <Button type="button" variant="ghost" onClick={() => setIsProductModalOpen(false)}>Cancel</Button>
                <Button type="submit">{editingProduct ? 'Update Product' : 'Create Product'}</Button>
              </div>
            </form>
          </Modal>

           {/* Customer Modal */}
           <Modal
            isOpen={isCustomerModalOpen}
            onClose={() => setIsCustomerModalOpen(false)}
            title={editingCustomer ? "Edit Customer" : "Add New Customer"}
          >
            <form onSubmit={handleSaveCustomer} className="space-y-4">
              <Input 
                label="Full Name" 
                value={customerForm.name || ''} 
                onChange={e => setCustomerForm({...customerForm, name: e.target.value})} 
                required 
              />
              <Input 
                  label="Email Address" 
                  type="email"
                  value={customerForm.email || ''} 
                  onChange={e => setCustomerForm({...customerForm, email: e.target.value})} 
                  required 
                />
              <Input 
                label="Contact Number" 
                value={customerForm.contactNumber || ''} 
                onChange={e => setCustomerForm({...customerForm, contactNumber: e.target.value})} 
              />
              <Input 
                label="Address" 
                value={customerForm.address || ''} 
                onChange={e => setCustomerForm({...customerForm, address: e.target.value})} 
              />

              {/* Map Location Picker */}
              <div className="space-y-2">
                 <label className="block text-sm font-medium text-slate-700">Location Pin</label>
                 <div className="flex gap-2 mb-2">
                   <Button type="button" size="sm" variant="outline" onClick={handleGetCurrentLocation} className="gap-2">
                      <Navigation size={14} /> Get Current Location
                   </Button>
                   {customerForm.location && (
                      <Button type="button" size="sm" variant="ghost" onClick={() => setCustomerForm({...customerForm, location: undefined})} className="text-red-500">
                          Clear Pin
                      </Button>
                   )}
                 </div>
                 <MapPicker 
                   location={customerForm.location} 
                   onLocationSelect={(lat, lng) => setCustomerForm({...customerForm, location: { lat, lng }})} 
                 />
                 {customerForm.location ? (
                   <p className="text-xs text-green-600 flex items-center gap-1"><CheckCircle size={12}/> Location pinned: {customerForm.location.lat.toFixed(4)}, {customerForm.location.lng.toFixed(4)}</p>
                 ) : (
                   <p className="text-xs text-slate-400">Click on the map to pin location</p>
                 )}
              </div>
              
              <div className="flex justify-end pt-4 gap-2">
                <Button type="button" variant="ghost" onClick={() => setIsCustomerModalOpen(false)}>Cancel</Button>
                <Button type="submit">{editingCustomer ? 'Update Customer' : 'Add Customer'}</Button>
              </div>
            </form>
          </Modal>

           {/* Receipt Modal for Admin */}
           <Modal 
            isOpen={!!viewingReceiptBooking}
            onClose={() => setViewingReceiptBooking(null)}
            title="Booking Receipt"
           >
             {viewingReceiptBooking && (
               <Receipt 
                 booking={viewingReceiptBooking} 
                 products={products}
                 onClose={() => setViewingReceiptBooking(null)}
               />
             )}
           </Modal>
        </main>
      </div>
    );
  }

  // --- CUSTOMER PANEL ---
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
       {/* Navbar */}
       <header className="bg-white shadow-sm sticky top-0 z-30">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
           <div className="flex items-center gap-2">
              <img src={LOGO_URL} alt="Invictus" className="h-10 w-auto object-contain" />
           </div>
           
           <div className="flex items-center gap-4">
             <button 
               onClick={() => setIsCartOpen(true)}
               className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-full"
             >
               <ShoppingCart size={24} />
               {cart.length > 0 && (
                 <span className="absolute top-0 right-0 h-5 w-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                   {cart.reduce((a, b) => a + b.quantity, 0)}
                 </span>
               )}
             </button>
             <div className="h-8 w-px bg-slate-200"></div>
             <div className="flex items-center gap-2">
               <span className="text-sm font-medium text-slate-700 hidden sm:block">Hello, {currentUser.name}</span>
               <Button size="sm" variant="ghost" onClick={handleLogout}><LogOut size={16} /></Button>
             </div>
           </div>
         </div>
       </header>

       <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
         
         {/* Booking History Section */}
         <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Your Bookings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookings.filter(b => b.customerId === currentUser.id).map(booking => (
                <div key={booking.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                   <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{booking.id}</span>
                        <p className="text-sm text-slate-500">{new Date(booking.createdAt).toLocaleDateString()}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-bold rounded uppercase ${
                        booking.status === BookingStatus.CONFIRMED ? 'bg-green-100 text-green-700' :
                        booking.status === BookingStatus.CANCELLED ? 'bg-slate-100 text-slate-500 line-through' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {booking.status}
                      </span>
                   </div>
                   
                   <div className="space-y-3 mb-4">
                     {booking.items.slice(0, 3).map((item, idx) => {
                       const p = products.find(prod => prod.id === item.productId);
                       return (
                         <div key={idx} className="flex items-center justify-between text-sm">
                           <div className="flex items-center gap-2 overflow-hidden">
                             {p?.imageUrl && (
                               <img src={p.imageUrl} alt="" className="h-8 w-8 rounded object-cover bg-slate-100 flex-shrink-0 border border-slate-100" />
                             )}
                             <span className="text-slate-700 truncate max-w-[140px]">{p?.name || 'Unknown'}</span>
                           </div>
                           <span className="text-slate-500 font-medium ml-2">x{item.quantity}</span>
                         </div>
                       )
                     })}
                     {booking.items.length > 3 && <p className="text-xs text-slate-400 italic pl-10">+ {booking.items.length - 3} more items</p>}
                   </div>

                   <div className="flex items-end justify-between border-t pt-4">
                      <div>
                        <p className="text-xs text-slate-500">Total Amount</p>
                        <p className="text-lg font-bold text-slate-900">{formatPHP(booking.totalPrice)}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" onClick={() => setViewingDetailsBooking(booking)} title="View Details">
                           <Eye size={18} />
                        </Button>
                        {booking.status === BookingStatus.PENDING && (
                           <>
                            <Button size="sm" variant="outline" onClick={() => handleEditPendingBooking(booking)}>Edit</Button>
                            <Button size="sm" variant="danger" onClick={() => handleCancelBooking(booking.id)}>Cancel</Button>
                           </>
                        )}
                        {booking.status === BookingStatus.CONFIRMED && (
                           <Button size="sm" variant="primary" onClick={() => setViewingReceiptBooking(booking)}>Receipt</Button>
                        )}
                      </div>
                   </div>
                </div>
              ))}
              {bookings.filter(b => b.customerId === currentUser.id).length === 0 && (
                <div className="col-span-full py-12 text-center text-slate-400 border-2 border-dashed border-slate-200 rounded-xl">
                  No bookings yet. Start shopping below!
                </div>
              )}
            </div>
         </section>

         {/* Product Catalog */}
         <section>
           <h2 className="text-2xl font-bold text-slate-900 mb-6">Catalog</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
             {products.map(product => (
               <div key={product.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full group">
                 <div className="h-48 overflow-hidden bg-slate-100 relative">
                   <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                   <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded text-xs font-bold text-slate-700">
                     {product.category}
                   </div>
                 </div>
                 <div className="p-5 flex-1 flex flex-col">
                   <h3 className="font-bold text-slate-900 text-lg mb-1">{product.name}</h3>
                   <p className="text-sm text-slate-500 mb-4 line-clamp-2">{product.description}</p>
                   <div className="mt-auto flex items-center justify-between">
                     <span className="text-xl font-bold text-blue-900">{formatPHP(product.price)}</span>
                     <Button size="sm" onClick={() => addToCart(product)} className="rounded-full h-10 w-10 p-0 flex items-center justify-center">
                       <Plus size={20} />
                     </Button>
                   </div>
                 </div>
               </div>
             ))}
           </div>
         </section>
       </main>

       {/* Cart Slide-over / Modal */}
       <Modal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} title="New Booking Draft">
         {cart.length === 0 ? (
           <div className="text-center py-10 text-slate-500">
             Your cart is empty.
           </div>
         ) : (
           <>
             <div className="space-y-4 mb-6">
               {cart.map(item => {
                 const product = products.find(p => p.id === item.productId);
                 if (!product) return null;
                 return (
                   <div key={item.productId} className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <div className="flex-1">
                        <h4 className="font-medium text-slate-900">{product.name}</h4>
                        <p className="text-xs text-slate-500">{formatPHP(product.price)} / unit</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center border rounded-md">
                          <button onClick={() => updateCartQuantity(item.productId, -1)} className="px-2 py-1 text-slate-500 hover:bg-slate-50">-</button>
                          <span className="px-2 text-sm font-medium">{item.quantity}</span>
                          <button onClick={() => updateCartQuantity(item.productId, 1)} className="px-2 py-1 text-slate-500 hover:bg-slate-50">+</button>
                        </div>
                        <button onClick={() => removeFromCart(item.productId)} className="text-red-400 hover:text-red-600">
                          <Trash2 size={18} />
                        </button>
                      </div>
                   </div>
                 );
               })}
             </div>
             <div className="flex justify-between items-center mb-6 pt-2">
               <span className="text-lg font-semibold">Total</span>
               <span className="text-2xl font-bold text-blue-900">{formatPHP(calculateTotal(cart))}</span>
             </div>
             <Button className="w-full py-3 text-lg" onClick={handleCreateBooking}>
               Confirm Booking
             </Button>
           </>
         )}
       </Modal>

       {/* View Receipt Modal */}
       <Modal 
          isOpen={!!viewingReceiptBooking} 
          onClose={() => setViewingReceiptBooking(null)} 
          title="Booking Receipt"
       >
         {viewingReceiptBooking && (
           <Receipt 
             booking={viewingReceiptBooking} 
             products={products}
             onClose={() => setViewingReceiptBooking(null)}
           />
         )}
       </Modal>

       {/* View Order Details Modal */}
       <Modal
          isOpen={!!viewingDetailsBooking}
          onClose={() => setViewingDetailsBooking(null)}
          title="Order Details"
       >
          {viewingDetailsBooking && (
            <div className="space-y-6">
               <div className="flex justify-between items-start border-b pb-4">
                  <div>
                    <p className="text-sm text-slate-500">Order ID</p>
                    <p className="font-mono font-bold text-slate-900">{viewingDetailsBooking.id}</p>
                  </div>
                  <div className="text-right">
                     <p className="text-sm text-slate-500">Date Placed</p>
                     <p className="font-medium text-slate-900">{new Date(viewingDetailsBooking.createdAt).toLocaleString()}</p>
                  </div>
               </div>

               <div>
                  <h4 className="font-semibold text-slate-900 mb-3">Items</h4>
                  <div className="bg-slate-50 rounded-lg p-4 space-y-3">
                     {viewingDetailsBooking.items.map((item, idx) => {
                        const product = products.find(p => p.id === item.productId);
                        return (
                           <div key={idx} className="flex items-center justify-between text-sm border-b border-slate-100 last:border-0 pb-3 last:pb-0">
                              <div className="flex items-center gap-3 flex-1 pr-4">
                                {product?.imageUrl && (
                                  <div className="h-12 w-12 rounded-lg bg-slate-200 overflow-hidden flex-shrink-0 border border-slate-200">
                                    <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
                                  </div>
                                )}
                                <div>
                                   <p className="font-medium text-slate-900">{product?.name || 'Unknown Item'}</p>
                                   <p className="text-xs text-slate-500">{formatPHP(product?.price || 0)} x {item.quantity}</p>
                                </div>
                              </div>
                              <p className="font-medium text-slate-900">
                                 {formatPHP((product?.price || 0) * item.quantity)}
                              </p>
                           </div>
                        );
                     })}
                  </div>
               </div>
               
               <div className="flex justify-between items-center border-t pt-4">
                  <p className="font-semibold text-slate-700">Total Amount</p>
                  <p className="text-2xl font-bold text-blue-900">{formatPHP(viewingDetailsBooking.totalPrice)}</p>
               </div>

               <div className="flex justify-end gap-2">
                 {viewingDetailsBooking.status === BookingStatus.CONFIRMED && (
                    <Button onClick={() => {
                      setViewingReceiptBooking(viewingDetailsBooking);
                      setViewingDetailsBooking(null);
                    }}>
                       View Receipt
                    </Button>
                 )}
                 <Button variant="ghost" onClick={() => setViewingDetailsBooking(null)}>Close</Button>
               </div>
            </div>
          )}
       </Modal>

       {/* AI Chatbot */}
       <ChatBot products={products} />
    </div>
  );
}

export default App;