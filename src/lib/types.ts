export type OrderStatus = 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export type Order = {
  id: string;
  customerName: string;
  orderDate: string;
  status: OrderStatus;
  total: number;
  trackingNumber: string;
};

export type InventoryStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export type InventoryItem = {
  id: string;
  productName: string;
  sku: string;
  quantity: number;
  reorderLevel: number;
  status: InventoryStatus;
  location: string;
};

export type Supplier = {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  rating: number;
  onTimeDelivery: number;
  avatarUrl: string;
  avatarHint: string;
};

export type SmartAlertState = {
  alertSummary: string;
  riskLevel: 'High' | 'Medium' | 'Low';
  recommendations: string;
} | null;
