import type { Order, InventoryItem, Supplier } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const orders: Order[] = [
  { id: 'ORD-001', customerName: 'Desi Tech Corp.', orderDate: '2024-07-20', status: 'Shipped', total: 1500.00, trackingNumber: '1Z999AA10123456784' },
  { id: 'ORD-002', customerName: 'Jugaad Innovations', orderDate: '2024-07-19', status: 'Delivered', total: 850.50, trackingNumber: '1Z999AA10123456785' },
  { id: 'ORD-003', customerName: 'Vedic Industries', orderDate: '2024-07-21', status: 'Processing', total: 3200.75, trackingNumber: 'N/A' },
  { id: 'ORD-004', customerName: 'Bharat Hardware', orderDate: '2024-07-18', status: 'Delivered', total: 450.00, trackingNumber: '1Z999AA10123456786' },
  { id: 'ORD-005', customerName: 'Apna Bazaar Retail', orderDate: '2024-07-22', status: 'Processing', total: 120.99, trackingNumber: 'N/A' },
  { id: 'ORD-006', customerName: 'Sangam Corp', orderDate: '2024-07-15', status: 'Cancelled', total: 2300.00, trackingNumber: 'N/A' },
];

export const inventoryItems: InventoryItem[] = [
  { id: 'PROD-101', productName: 'High-Capacity SSD 1TB', sku: 'SSD-HC-1TB', quantity: 150, reorderLevel: 50, status: 'In Stock', location: 'Warehouse A' },
  { id: 'PROD-102', productName: 'Quantum Processor QX-9', sku: 'CPU-QP-QX9', quantity: 45, reorderLevel: 50, status: 'Low Stock', location: 'Warehouse B' },
  { id: 'PROD-103', productName: 'DDR5 RAM 16GB Module', sku: 'RAM-DDR5-16', quantity: 300, reorderLevel: 100, status: 'In Stock', location: 'Warehouse A' },
  { id: 'PROD-104', productName: 'Carbon Fiber Laptop Case', sku: 'CASE-LP-CF', quantity: 0, reorderLevel: 20, status: 'Out of Stock', location: 'Warehouse C' },
  { id: 'PROD-105', productName: '4K IPS Monitor 27-inch', sku: 'MON-4K-27', quantity: 75, reorderLevel: 30, status: 'In Stock', location: 'Warehouse B' },
];

const [supplier1, supplier2, supplier3, supplier4] = PlaceHolderImages;

export const suppliers: Supplier[] = [
  { id: 'SUP-001', name: 'Adani Components', contactPerson: 'Priya Sharma', email: 'priya.sharma@adanicomp.com', phone: '123-456-7890', rating: 4.8, onTimeDelivery: 98, avatarUrl: supplier1.imageUrl, avatarHint: supplier1.imageHint },
  { id: 'SUP-002', name: 'Birla Logistics', contactPerson: 'Rajesh Kumar', email: 'rajesh.kumar@birlalog.com', phone: '987-654-3210', rating: 4.5, onTimeDelivery: 92, avatarUrl: supplier2.imageUrl, avatarHint: supplier2.imageHint },
  { id: 'SUP-003', name: 'Tata Manufacturing', contactPerson: 'Anjali Mehta', email: 'anjali.m@tataman.com', phone: '555-123-4567', rating: 4.9, onTimeDelivery: 99, avatarUrl: supplier3.imageUrl, avatarHint: supplier3.imageHint },
  { id: 'SUP-004', name: 'Mahindra Distribution', contactPerson: 'Sanjay Gupta', email: 'sgupta@mahindradist.com', phone: '555-987-6543', rating: 4.2, onTimeDelivery: 88, avatarUrl: supplier4.imageUrl, avatarHint: supplier4.imageHint },
];

export const orderFulfillmentData = [
  { month: 'January', fulfilled: 320, total: 350 },
  { month: 'February', fulfilled: 340, total: 370 },
  { month: 'March', fulfilled: 410, total: 450 },
  { month: 'April', fulfilled: 380, total: 400 },
  { month: 'May', fulfilled: 450, total: 480 },
  { month: 'June', fulfilled: 470, total: 500 },
];

export const inventoryTurnoverData = [
    { date: "2024-01-01", turnover: 4.5 },
    { date: "2024-02-01", turnover: 4.8 },
    { date: "2024-03-01", turnover: 5.1 },
    { date: "2024-04-01", turnover: 5.0 },
    { date: "2024-05-01", turnover: 5.3 },
    { date: "2024-06-01", turnover: 5.5 },
];

export const recentActivity = [
  { id: 1, type: 'order', description: 'New order ORD-005 placed by Apna Bazaar Retail.', time: '2h ago' },
  { id: 2, type: 'inventory', description: 'Stock for "Quantum Processor QX-9" is low.', time: '1d ago' },
  { id: 3, type: 'supplier', description: 'New contract signed with Tata Manufacturing.', time: '2d ago' },
  { id: 4, type: 'order', description: 'Order ORD-002 delivered to Jugaad Innovations.', time: '3d ago' },
];

export const defaultSmartAlertData = {
    realTimeData: "Inventory levels for component 'X-23' at Warehouse B are at 5% of capacity, down from 60% last week. A major hurricane is forming in the region where our primary supplier for 'X-23' is located. Shipping lane traffic data shows a 30% increase in congestion on primary routes from that region.",
    predictiveAnalytics: "Predictive models show a 95% probability of a stockout of component 'X-23' within the next 7 days. The hurricane has an 80% chance of disrupting the supplier's operations for at least 2 weeks. Alternative suppliers have a 4-week lead time."
};
