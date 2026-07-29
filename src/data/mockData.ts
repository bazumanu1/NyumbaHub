import { Apartment, House, Tenant, Payment, Complaint, MaintenanceRequest, Announcement, User } from '../types';

export const MOCK_USERS: User[] = [
  {
    id: 'usr-1',
    name: 'Admin Juma',
    email: 'admin@nyumbahub.co.ke',
    phone: '+254 712 345 678',
    role: 'super_admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
  },
  {
    id: 'usr-2',
    name: 'Director Maina',
    email: 'owner@nyumbahub.co.ke',
    phone: '+254 722 987 654',
    role: 'property_owner',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
  },
  {
    id: 'usr-3',
    name: 'Sarah Ochieng',
    email: 'manager@nyumbahub.co.ke',
    phone: '+254 733 456 789',
    role: 'property_manager',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'
  },
  {
    id: 'usr-4',
    name: 'David Kimani',
    email: 'accounts@nyumbahub.co.ke',
    phone: '+254 711 223 344',
    role: 'accountant',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'
  },
  {
    id: 'usr-5',
    name: 'Peter Wekesa',
    email: 'caretaker@nyumbahub.co.ke',
    phone: '+254 720 112 233',
    role: 'caretaker',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
  },
  {
    id: 'usr-6',
    name: 'Brenda Akinyi',
    email: 'tenant@nyumbahub.co.ke',
    phone: '+254 791 234 567',
    role: 'tenant',
    apartmentId: 'apt-1',
    houseNumber: 'A-102',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150'
  }
];

export const MOCK_APARTMENTS: Apartment[] = [
  {
    id: 'apt-1',
    name: 'Savannah Heights Apartments',
    logo: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=150',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800'
    ],
    description: 'Luxury modern apartments situated in the heart of Kilimani with rooftop pool, high-speed lifts, and backup generator.',
    location: 'Kilimani, Nairobi',
    county: 'Nairobi',
    town: 'Nairobi',
    estate: 'Kilimani',
    streetAddress: 'Argwings Kodhek Road',
    gpsCoordinates: { lat: -1.2921, lng: 36.7845 },
    amenities: ['High-speed Lifts', 'Borehole', 'Backup Generator', 'CCTV & Intercom', 'Gym & Pool', 'Ample Parking', 'Fiber Internet'],
    blocksCount: 2,
    floorsCount: 6,
    status: 'Active',
    totalHouses: 48,
    occupiedHouses: 44
  },
  {
    id: 'apt-2',
    name: 'Nile Breeze Courts',
    logo: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=150',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'
    ],
    description: 'Serene and secure family-friendly gated community in Westlands featuring manicured gardens and children playground.',
    location: 'Westlands, Nairobi',
    county: 'Nairobi',
    town: 'Nairobi',
    estate: 'Westlands',
    streetAddress: 'Mpaka Road',
    gpsCoordinates: { lat: -1.2642, lng: 36.8063 },
    amenities: ['Children Play Area', 'Borehole Water', '24/7 Security', 'Ample Parking', 'Electric Fence'],
    blocksCount: 3,
    floorsCount: 5,
    status: 'Active',
    totalHouses: 60,
    occupiedHouses: 55
  },
  {
    id: 'apt-3',
    name: 'Victoria Towers',
    logo: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=150',
    images: [
      'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800'
    ],
    description: 'Premier lakeside commercial & residential complex with scenic views of Lake Victoria and premium finishing.',
    location: 'Milimani, Kisumu',
    county: 'Kisumu',
    town: 'Kisumu',
    estate: 'Milimani',
    streetAddress: 'Oginga Odinga Street',
    gpsCoordinates: { lat: -0.0917, lng: 34.7679 },
    amenities: ['Lakeside View', 'High-speed Fiber', 'Elevator', 'Ample Parking', 'Rooftop Lounge'],
    blocksCount: 1,
    floorsCount: 8,
    status: 'Active',
    totalHouses: 32,
    occupiedHouses: 28
  }
];

export const MOCK_HOUSES: House[] = [
  {
    id: 'hse-101',
    apartmentId: 'apt-1',
    apartmentName: 'Savannah Heights Apartments',
    houseNumber: 'A-101',
    houseType: 'Two Bedroom',
    monthlyRent: 65000,
    securityDeposit: 65000,
    floorNumber: 1,
    block: 'Block A',
    parkingSlot: 'Slot #12',
    waterMeterNumber: 'WM-88392',
    electricityMeterNumber: 'EM-442109',
    internetAvailable: true,
    balcony: true,
    furnished: false,
    squareFeet: 1150,
    status: 'Occupied',
    tenantId: 'tnt-1',
    tenantName: 'Brian Kiprop'
  },
  {
    id: 'hse-102',
    apartmentId: 'apt-1',
    apartmentName: 'Savannah Heights Apartments',
    houseNumber: 'A-102',
    houseType: 'One Bedroom',
    monthlyRent: 45000,
    securityDeposit: 45000,
    floorNumber: 1,
    block: 'Block A',
    parkingSlot: 'Slot #15',
    waterMeterNumber: 'WM-88393',
    electricityMeterNumber: 'EM-442110',
    internetAvailable: true,
    balcony: true,
    furnished: true,
    squareFeet: 750,
    status: 'Occupied',
    tenantId: 'tnt-2',
    tenantName: 'Brenda Akinyi'
  },
  {
    id: 'hse-103',
    apartmentId: 'apt-1',
    apartmentName: 'Savannah Heights Apartments',
    houseNumber: 'A-103',
    houseType: 'Studio Apartment',
    monthlyRent: 35000,
    securityDeposit: 35000,
    floorNumber: 1,
    block: 'Block A',
    parkingSlot: 'Slot #18',
    waterMeterNumber: 'WM-88394',
    electricityMeterNumber: 'EM-442111',
    internetAvailable: true,
    balcony: false,
    furnished: true,
    squareFeet: 500,
    status: 'Vacant'
  },
  {
    id: 'hse-201',
    apartmentId: 'apt-2',
    apartmentName: 'Nile Breeze Courts',
    houseNumber: 'B-201',
    houseType: 'Three Bedroom',
    monthlyRent: 95000,
    securityDeposit: 95000,
    floorNumber: 2,
    block: 'Block B',
    parkingSlot: 'Slot #04',
    waterMeterNumber: 'WM-92104',
    electricityMeterNumber: 'EM-551022',
    internetAvailable: true,
    balcony: true,
    furnished: false,
    squareFeet: 1500,
    status: 'Occupied',
    tenantId: 'tnt-3',
    tenantName: 'Dr. James Mwangi'
  },
  {
    id: 'hse-202',
    apartmentId: 'apt-2',
    apartmentName: 'Nile Breeze Courts',
    houseNumber: 'B-202',
    houseType: 'Bedsitter',
    monthlyRent: 18000,
    securityDeposit: 18000,
    floorNumber: 2,
    block: 'Block B',
    waterMeterNumber: 'WM-92105',
    electricityMeterNumber: 'EM-551023',
    internetAvailable: true,
    balcony: false,
    furnished: false,
    squareFeet: 300,
    status: 'Vacant'
  }
];

export const MOCK_TENANTS: Tenant[] = [
  {
    id: 'tnt-1',
    fullName: 'Brian Kiprop',
    passportPhoto: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
    nationalId: '32456789',
    kraPin: 'A009876543M',
    phone: '+254 712 998 877',
    email: 'brian.kiprop@gmail.com',
    occupation: 'Software Engineer',
    employer: 'Safaricom PLC',
    emergencyContact: { name: 'Mercy Kiprop', phone: '+254 722 111 222', relation: 'Spouse' },
    nextOfKin: { name: 'David Kiprop', phone: '+254 733 444 555', relation: 'Brother' },
    moveInDate: '2024-01-15',
    leaseStartDate: '2024-01-15',
    leaseEndDate: '2026-01-14',
    apartmentId: 'apt-1',
    apartmentName: 'Savannah Heights Apartments',
    houseNumber: 'A-101',
    houseType: 'Two Bedroom',
    monthlyRent: 65000,
    depositPaid: 65000,
    leaseStatus: 'Active',
    currentBalance: 0,
    outstandingBalance: 0,
    nextDueDate: '2026-08-05',
    paymentStatus: 'Paid'
  },
  {
    id: 'tnt-2',
    fullName: 'Brenda Akinyi',
    passportPhoto: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150',
    nationalId: '29876543',
    kraPin: 'A004567891K',
    phone: '+254 791 234 567',
    email: 'tenant@nyumbahub.co.ke',
    occupation: 'Digital Marketer',
    employer: 'Apex Media Agency',
    emergencyContact: { name: 'Kevin Omondi', phone: '+254 711 555 666', relation: 'Brother' },
    nextOfKin: { name: 'Grace Akinyi', phone: '+254 720 999 888', relation: 'Mother' },
    moveInDate: '2024-05-01',
    leaseStartDate: '2024-05-01',
    leaseEndDate: '2026-04-30',
    apartmentId: 'apt-1',
    apartmentName: 'Savannah Heights Apartments',
    houseNumber: 'A-102',
    houseType: 'One Bedroom',
    monthlyRent: 45000,
    depositPaid: 45000,
    leaseStatus: 'Active',
    currentBalance: 45000,
    outstandingBalance: 45000,
    nextDueDate: '2026-08-01',
    paymentStatus: 'Due Today'
  },
  {
    id: 'tnt-3',
    fullName: 'Dr. James Mwangi',
    passportPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    nationalId: '24112233',
    kraPin: 'A001234567X',
    phone: '+254 722 334 455',
    email: 'j.mwangi@hospital.org',
    occupation: 'Medical Doctor',
    employer: 'Aga Khan University Hospital',
    emergencyContact: { name: 'Susan Mwangi', phone: '+254 733 222 111', relation: 'Spouse' },
    nextOfKin: { name: 'Peter Mwangi', phone: '+254 721 888 777', relation: 'Father' },
    moveInDate: '2023-08-01',
    leaseStartDate: '2023-08-01',
    leaseEndDate: '2026-07-31',
    apartmentId: 'apt-2',
    apartmentName: 'Nile Breeze Courts',
    houseNumber: 'B-201',
    houseType: 'Three Bedroom',
    monthlyRent: 95000,
    depositPaid: 95000,
    leaseStatus: 'Active',
    currentBalance: 95000,
    outstandingBalance: 95000,
    nextDueDate: '2026-07-25',
    paymentStatus: 'Overdue'
  }
];

export const MOCK_PAYMENTS: Payment[] = [
  {
    id: 'pay-001',
    receiptNumber: 'NH-RCP-2026-8812',
    tenantId: 'tnt-1',
    tenantName: 'Brian Kiprop',
    apartmentName: 'Savannah Heights Apartments',
    houseNumber: 'A-101',
    amount: 65000,
    balanceAfter: 0,
    paymentMethod: 'M-Pesa STK Push',
    transactionReference: 'RGH7923K9A',
    status: 'Completed',
    date: '2026-07-01',
    time: '10:14 AM',
    phoneNumber: '+254 712 998 877'
  },
  {
    id: 'pay-002',
    receiptNumber: 'NH-RCP-2026-8790',
    tenantId: 'tnt-2',
    tenantName: 'Brenda Akinyi',
    apartmentName: 'Savannah Heights Apartments',
    houseNumber: 'A-102',
    amount: 45000,
    balanceAfter: 0,
    paymentMethod: 'M-Pesa Paybill',
    transactionReference: 'RGE5541L2B',
    status: 'Completed',
    date: '2026-06-02',
    time: '02:45 PM',
    phoneNumber: '+254 791 234 567'
  },
  {
    id: 'pay-003',
    receiptNumber: 'NH-RCP-2026-8654',
    tenantId: 'tnt-3',
    tenantName: 'Dr. James Mwangi',
    apartmentName: 'Nile Breeze Courts',
    houseNumber: 'B-201',
    amount: 95000,
    balanceAfter: 0,
    paymentMethod: 'Visa/Mastercard',
    transactionReference: 'TRX-9948210',
    status: 'Completed',
    date: '2026-06-01',
    time: '09:30 AM'
  }
];

export const MOCK_COMPLAINTS: Complaint[] = [
  {
    id: 'cmp-101',
    tenantId: 'tnt-2',
    tenantName: 'Brenda Akinyi',
    apartmentName: 'Savannah Heights Apartments',
    houseNumber: 'A-102',
    subject: 'Kitchen sink tap leaking persistently',
    category: 'Plumbing',
    priority: 'Medium',
    status: 'In Progress',
    dateSubmitted: '2026-07-26 09:15 AM',
    messages: [
      {
        id: 'msg-1',
        senderId: 'tnt-2',
        senderName: 'Brenda Akinyi',
        senderRole: 'Tenant',
        message: 'Hello management, the kitchen sink pipe underneath is leaking water and soaking the cabinet.',
        timestamp: '2026-07-26 09:15 AM'
      },
      {
        id: 'msg-2',
        senderId: 'usr-5',
        senderName: 'Peter Wekesa',
        senderRole: 'Caretaker',
        message: 'Hello Brenda, noted. I have dispatched plumber John to check it out this afternoon.',
        timestamp: '2026-07-26 10:30 AM'
      }
    ]
  },
  {
    id: 'cmp-102',
    tenantId: 'tnt-3',
    tenantName: 'Dr. James Mwangi',
    apartmentName: 'Nile Breeze Courts',
    houseNumber: 'B-201',
    subject: 'Backup generator failed during evening blackout',
    category: 'Electricity',
    priority: 'High',
    status: 'Submitted',
    dateSubmitted: '2026-07-27 08:20 PM',
    messages: [
      {
        id: 'msg-3',
        senderId: 'tnt-3',
        senderName: 'Dr. James Mwangi',
        senderRole: 'Tenant',
        message: 'There was a power outage in Block B at 8 PM and the automatic generator did not kick in.',
        timestamp: '2026-07-27 08:20 PM'
      }
    ]
  }
];

export const MOCK_MAINTENANCE: MaintenanceRequest[] = [
  {
    id: 'mnt-001',
    tenantId: 'tnt-1',
    tenantName: 'Brian Kiprop',
    apartmentName: 'Savannah Heights Apartments',
    houseNumber: 'A-101',
    issue: 'Living room light fixture repair',
    description: 'Replacing faulty LED ceiling cassette in the main lounge.',
    priority: 'Low',
    status: 'Completed',
    assignedTechnician: 'Electrician Sam',
    scheduledDate: '2026-07-20',
    completedDate: '2026-07-20',
    createdAt: '2026-07-19'
  },
  {
    id: 'mnt-002',
    tenantId: 'tnt-2',
    tenantName: 'Brenda Akinyi',
    apartmentName: 'Savannah Heights Apartments',
    houseNumber: 'A-102',
    issue: 'Kitchen sink pipe repair',
    description: 'Fixing leaking PVC trap under the kitchen sink.',
    priority: 'Medium',
    status: 'In Progress',
    assignedTechnician: 'Plumber John',
    scheduledDate: '2026-07-28',
    createdAt: '2026-07-26'
  }
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Scheduled Borehole Maintenance & Water Interruption',
    category: 'Water Notice',
    content: 'Please note there will be scheduled water interruption on Thursday 30th July from 9:00 AM to 4:00 PM for routine borehole pump servicing. Kindly store adequate water.',
    apartmentName: 'Savannah Heights Apartments',
    date: '2026-07-28',
    author: 'Property Manager',
    priority: 'Important'
  },
  {
    id: 'ann-2',
    title: 'August 2026 Rent Payment Deadline & M-Pesa Paybill Reminder',
    category: 'Rent Reminder',
    content: 'Friendly reminder that August rent is due by 5th August 2026. Use Paybill No. 247247, Account: [Your House Number] or use the instant STK push feature on NyumbaHub portal.',
    apartmentName: 'All Apartments',
    date: '2026-07-27',
    author: 'Accounts Department',
    priority: 'Normal'
  }
];
