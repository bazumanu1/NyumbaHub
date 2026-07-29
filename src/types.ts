export type UserRole = 'super_admin' | 'property_owner' | 'property_manager' | 'accountant' | 'caretaker' | 'tenant';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar: string;
  apartmentId?: string;
  houseNumber?: string;
}

export type HouseType = 
  | 'Single Room'
  | 'Bedsitter'
  | 'Studio Apartment'
  | 'One Bedroom'
  | 'Two Bedroom'
  | 'Three Bedroom'
  | 'Four Bedroom';

export type HouseStatus = 'Vacant' | 'Occupied' | 'Reserved' | 'Maintenance';

export interface House {
  id: string;
  apartmentId: string;
  apartmentName: string;
  houseNumber: string;
  houseType: HouseType;
  monthlyRent: number;
  securityDeposit: number;
  floorNumber: number;
  block: string;
  parkingSlot?: string;
  waterMeterNumber: string;
  electricityMeterNumber: string;
  internetAvailable: boolean;
  balcony: boolean;
  furnished: boolean;
  squareFeet: number;
  status: HouseStatus;
  tenantId?: string;
  tenantName?: string;
}

export interface Apartment {
  id: string;
  name: string;
  logo: string;
  images: string[];
  description: string;
  location: string;
  county: string;
  town: string;
  estate: string;
  streetAddress: string;
  gpsCoordinates: { lat: number; lng: number };
  amenities: string[];
  blocksCount: number;
  floorsCount: number;
  status: 'Active' | 'Inactive' | 'Under Maintenance';
  totalHouses: number;
  occupiedHouses: number;
}

export interface Tenant {
  id: string;
  fullName: string;
  passportPhoto: string;
  nationalId: string;
  kraPin: string;
  phone: string;
  email: string;
  occupation: string;
  employer: string;
  emergencyContact: { name: string; phone: string; relation: string };
  nextOfKin: { name: string; phone: string; relation: string };
  moveInDate: string;
  leaseStartDate: string;
  leaseEndDate: string;
  apartmentId: string;
  apartmentName: string;
  houseNumber: string;
  houseType: HouseType;
  monthlyRent: number;
  depositPaid: number;
  leaseStatus: 'Active' | 'Pending Renewal' | 'Terminated' | 'Expired';
  currentBalance: number;
  outstandingBalance: number;
  nextDueDate: string;
  paymentStatus: 'Paid' | 'Pending' | 'Due Today' | 'Overdue';
}

export interface Payment {
  id: string;
  receiptNumber: string;
  tenantId: string;
  tenantName: string;
  apartmentName: string;
  houseNumber: string;
  amount: number;
  balanceAfter: number;
  paymentMethod: 'M-Pesa STK Push' | 'M-Pesa Paybill' | 'M-Pesa Till' | 'Visa/Mastercard' | 'PayPal' | 'Bank Transfer';
  transactionReference: string;
  status: 'Completed' | 'Pending' | 'Failed' | 'Reversed';
  date: string;
  time: string;
  phoneNumber?: string;
}

export type ComplaintCategory = 'Plumbing' | 'Electricity' | 'Water' | 'Internet' | 'Security' | 'Noise' | 'Cleaning' | 'Rent Issues' | 'General';
export type ComplaintPriority = 'Low' | 'Medium' | 'High' | 'Emergency';
export type ComplaintStatus = 'Submitted' | 'In Progress' | 'Resolved' | 'Closed';

export interface ComplaintMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: string;
  message: string;
  timestamp: string;
}

export interface Complaint {
  id: string;
  tenantId: string;
  tenantName: string;
  apartmentName: string;
  houseNumber: string;
  subject: string;
  category: ComplaintCategory;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  dateSubmitted: string;
  images?: string[];
  messages: ComplaintMessage[];
}

export type MaintenancePriority = 'Low' | 'Medium' | 'High' | 'Emergency';
export type MaintenanceStatus = 'Pending' | 'Scheduled' | 'In Progress' | 'Completed' | 'Cancelled';

export interface MaintenanceRequest {
  id: string;
  tenantId: string;
  tenantName: string;
  apartmentName: string;
  houseNumber: string;
  issue: string;
  description: string;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  assignedTechnician?: string;
  scheduledDate?: string;
  completedDate?: string;
  photos?: string[];
  createdAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  category: 'Water Notice' | 'Power Outage' | 'Security' | 'Garbage Collection' | 'Rent Reminder' | 'General';
  content: string;
  apartmentName: string; // 'All Apartments' or specific
  date: string;
  author: string;
  priority: 'Normal' | 'Important' | 'Urgent';
}

export interface ReportItem {
  id: string;
  title: string;
  date: string;
  type: string;
  amount?: number;
  status: string;
  details: string;
}
