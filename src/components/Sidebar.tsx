import React from 'react';
import { UserRole } from '../types';
import { 
  LayoutDashboard, 
  Building2, 
  Home, 
  Users, 
  CreditCard, 
  MessageSquareWarning, 
  Wrench, 
  Megaphone, 
  FileText, 
  Settings,
  ShieldCheck
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  role: UserRole;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, onSelectTab, role }) => {
  const getNavItems = () => {
    switch (role) {
      case 'tenant':
        return [
          { id: 'dashboard', label: 'My Portal', icon: LayoutDashboard },
          { id: 'payments', label: 'Pay Rent & Receipts', icon: CreditCard },
          { id: 'complaints', label: 'My Complaints', icon: MessageSquareWarning },
          { id: 'maintenance', label: 'Maintenance Requests', icon: Wrench },
          { id: 'announcements', label: 'Announcements', icon: Megaphone }
        ];
      case 'caretaker':
        return [
          { id: 'dashboard', label: 'Caretaker Dashboard', icon: LayoutDashboard },
          { id: 'maintenance', label: 'Maintenance Jobs', icon: Wrench },
          { id: 'complaints', label: 'Tenant Complaints', icon: MessageSquareWarning },
          { id: 'announcements', label: 'Announcements', icon: Megaphone }
        ];
      case 'accountant':
        return [
          { id: 'dashboard', label: 'Financial Dashboard', icon: LayoutDashboard },
          { id: 'payments', label: 'Payments & Reconciliation', icon: CreditCard },
          { id: 'reports', label: 'Financial Reports', icon: FileText }
        ];
      default: // super_admin, property_owner, property_manager
        return [
          { id: 'dashboard', label: 'Overview Dashboard', icon: LayoutDashboard },
          { id: 'apartments', label: 'Apartments & Estates', icon: Building2 },
          { id: 'houses', label: 'House Units', icon: Home },
          { id: 'tenants', label: 'Tenants Directory', icon: Users },
          { id: 'payments', label: 'Rent Payments & M-Pesa', icon: CreditCard },
          { id: 'complaints', label: 'Complaint Center', icon: MessageSquareWarning },
          { id: 'maintenance', label: 'Maintenance Requests', icon: Wrench },
          { id: 'announcements', label: 'Announcements', icon: Megaphone },
          { id: 'reports', label: 'Reports & Analytics', icon: FileText },
          { id: 'settings', label: 'System Settings', icon: Settings }
        ];
    }
  };

  const navItems = getNavItems();

  return (
    <aside className="w-64 bg-stone-900 text-stone-300 min-h-[calc(100vh-4rem)] p-4 flex flex-col justify-between hidden md:flex shrink-0">
      <div className="space-y-6">
        <div className="px-3 py-2">
          <p className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider">
            {role.replace('_', ' ')} Navigation
          </p>
        </div>
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${isActive ? 'bg-emerald-600 text-white shadow-md' : 'text-stone-400 hover:bg-stone-800 hover:text-stone-100'}`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-stone-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-3 bg-stone-800/60 rounded-2xl border border-stone-800 text-xs text-stone-400 space-y-2">
        <div className="flex items-center space-x-2 text-emerald-400 font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>Daraja & PCI-DSS Secure</span>
        </div>
        <p className="text-[11px] text-stone-500">NyumbaHub v2.6 Enterprise Cloud Edition</p>
      </div>
    </aside>
  );
};
