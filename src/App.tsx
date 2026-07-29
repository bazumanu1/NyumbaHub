import React, { useState } from 'react';
import { UserRole, Apartment, House, Tenant, Payment, Complaint, MaintenanceRequest, Announcement, User, ComplaintMessage } from './types';
import { MOCK_USERS, MOCK_APARTMENTS, MOCK_HOUSES, MOCK_TENANTS, MOCK_PAYMENTS, MOCK_COMPLAINTS, MOCK_MAINTENANCE, MOCK_ANNOUNCEMENTS } from './data/mockData';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { ApartmentsView } from './components/ApartmentsView';
import { HousesView } from './components/HousesView';
import { TenantsView } from './components/TenantsView';
import { PaymentsView } from './components/PaymentsView';
import { ComplaintsView } from './components/ComplaintsView';
import { MaintenanceView } from './components/MaintenanceView';
import { AnnouncementsView } from './components/AnnouncementsView';
import { ReportsView } from './components/ReportsView';
import { SettingsView } from './components/SettingsView';
import { AiAssistantModal } from './components/AiAssistantModal';

export default function App() {
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>('super_admin');
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  // Application state
  const [apartments, setApartments] = useState<Apartment[]>(MOCK_APARTMENTS);
  const [houses, setHouses] = useState<House[]>(MOCK_HOUSES);
  const [tenants, setTenants] = useState<Tenant[]>(MOCK_TENANTS);
  const [payments, setPayments] = useState<Payment[]>(MOCK_PAYMENTS);
  const [complaints, setComplaints] = useState<Complaint[]>(MOCK_COMPLAINTS);
  const [maintenance, setMaintenance] = useState<MaintenanceRequest[]>(MOCK_MAINTENANCE);
  const [announcements, setAnnouncements] = useState<Announcement[]>(MOCK_ANNOUNCEMENTS);

  const currentUser = MOCK_USERS.find(u => u.role === currentUserRole) || MOCK_USERS[0];

  const handleRoleChange = (role: UserRole) => {
    setCurrentUserRole(role);
    setCurrentTab('dashboard'); // reset to dashboard on role switch
  };

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col font-sans text-stone-900 selection:bg-emerald-500 selection:text-white">
      
      <Navbar 
        currentUser={currentUser} 
        onRoleChange={handleRoleChange} 
        users={MOCK_USERS} 
        onOpenAiAssistant={() => setIsAiModalOpen(true)}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          currentTab={currentTab} 
          onSelectTab={setCurrentTab} 
          role={currentUserRole} 
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {currentTab === 'dashboard' && (
              <DashboardView 
                apartments={apartments}
                houses={houses}
                tenants={tenants}
                payments={payments}
                complaints={complaints}
                maintenance={maintenance}
                role={currentUserRole}
                onNavigate={setCurrentTab}
              />
            )}

            {currentTab === 'apartments' && (
              <ApartmentsView 
                apartments={apartments} 
                onAddApartment={(apt) => setApartments([apt, ...apartments])} 
              />
            )}

            {currentTab === 'houses' && (
              <HousesView 
                houses={houses} 
                apartments={apartments} 
                onAddHouse={(h) => setHouses([h, ...houses])} 
              />
            )}

            {currentTab === 'tenants' && (
              <TenantsView 
                tenants={tenants} 
                onAddTenant={(t) => setTenants([t, ...tenants])} 
              />
            )}

            {currentTab === 'payments' && (
              <PaymentsView 
                payments={payments} 
                tenants={tenants} 
                onAddPayment={(p) => setPayments([p, ...payments])} 
              />
            )}

            {currentTab === 'complaints' && (
              <ComplaintsView 
                complaints={complaints} 
                onAddComplaint={(c) => setComplaints([c, ...complaints])} 
                onAddMessage={(cmpId, msg) => {
                  setComplaints(complaints.map(c => c.id === cmpId ? { ...c, messages: [...c.messages, msg] } : c));
                }}
              />
            )}

            {currentTab === 'maintenance' && (
              <MaintenanceView 
                maintenance={maintenance} 
                onAddMaintenance={(m) => setMaintenance([m, ...maintenance])} 
              />
            )}

            {currentTab === 'announcements' && (
              <AnnouncementsView 
                announcements={announcements} 
                onAddAnnouncement={(a) => setAnnouncements([a, ...announcements])} 
              />
            )}

            {currentTab === 'reports' && (
              <ReportsView 
                payments={payments} 
                tenants={tenants} 
                houses={houses} 
              />
            )}

            {currentTab === 'settings' && (
              <SettingsView />
            )}
          </div>
        </main>
      </div>

      <AiAssistantModal 
        isOpen={isAiModalOpen} 
        onClose={() => setIsAiModalOpen(false)} 
      />

    </div>
  );
}
