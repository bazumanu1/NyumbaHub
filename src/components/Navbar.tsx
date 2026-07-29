import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { Building2, Bell, Sparkles, Shield, UserCheck, ChevronDown, LogOut, Search } from 'lucide-react';

interface NavbarProps {
  currentUser: User;
  onRoleChange: (role: UserRole) => void;
  users: User[];
  onOpenAiAssistant: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentUser, onRoleChange, users, onOpenAiAssistant }) => {
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const roleLabels: Record<UserRole, { label: string; badge: string }> = {
    super_admin: { label: 'Super Administrator', badge: 'bg-purple-100 text-purple-800' },
    property_owner: { label: 'Property Owner', badge: 'bg-blue-100 text-blue-800' },
    property_manager: { label: 'Property Manager', badge: 'bg-indigo-100 text-indigo-800' },
    accountant: { label: 'Accountant', badge: 'bg-emerald-100 text-emerald-800' },
    caretaker: { label: 'Caretaker', badge: 'bg-amber-100 text-amber-800' },
    tenant: { label: 'Tenant Portal', badge: 'bg-teal-100 text-teal-800' }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-stone-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Tagline */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-xl text-stone-900 tracking-tight">Nyumba<span className="text-emerald-600">Hub</span></span>
              <span className="text-xs bg-emerald-50 text-emerald-700 font-medium px-2 py-0.5 rounded-full border border-emerald-200 hidden sm:inline-block">
                Kenya 🇰🇪
              </span>
            </div>
            <p className="text-xs text-stone-500 hidden sm:block">Manage Smarter. Live Better.</p>
          </div>
        </div>

        {/* Center: Search bar */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input 
              type="text" 
              placeholder="Search apartments, houses, tenants, payments..." 
              className="w-full bg-stone-50 border border-stone-200 rounded-full pl-9 pr-4 py-1.5 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* Right Action Items */}
        <div className="flex items-center space-x-3">
          
          {/* AI Assistant Button */}
          <button 
            onClick={onOpenAiAssistant}
            className="flex items-center space-x-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-3.5 py-1.5 rounded-full text-xs font-medium shadow-sm transition-all transform hover:scale-105"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span className="hidden sm:inline">NyumbaGPT AI</span>
          </button>

          {/* Notifications Bell */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-full relative transition"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white border border-stone-200 rounded-2xl shadow-xl py-3 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-4 pb-2 border-b border-stone-100 flex items-center justify-between">
                  <h4 className="font-semibold text-sm text-stone-900">Notifications</h4>
                  <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-medium">3 New</span>
                </div>
                <div className="divide-y divide-stone-100 max-h-72 overflow-y-auto">
                  <div className="p-3 hover:bg-stone-50 cursor-pointer">
                    <p className="text-xs font-semibold text-stone-800">Rent Payment Received</p>
                    <p className="text-xs text-stone-500">Brian Kiprop (A-101) paid KES 65,000 via M-Pesa.</p>
                    <span className="text-[10px] text-stone-400 mt-1 block">10 mins ago</span>
                  </div>
                  <div className="p-3 hover:bg-stone-50 cursor-pointer">
                    <p className="text-xs font-semibold text-stone-800">New Complaint Submitted</p>
                    <p className="text-xs text-stone-500">Brenda Akinyi (A-102) reported plumbing leak.</p>
                    <span className="text-[10px] text-stone-400 mt-1 block">1 hour ago</span>
                  </div>
                  <div className="p-3 hover:bg-stone-50 cursor-pointer">
                    <p className="text-xs font-semibold text-stone-800">Borehole Water Notice</p>
                    <p className="text-xs text-stone-500">Scheduled maintenance on 30th July.</p>
                    <span className="text-[10px] text-stone-400 mt-1 block">3 hours ago</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Role Switcher Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
              className="flex items-center space-x-2 bg-stone-100 hover:bg-stone-200 px-3 py-1.5 rounded-xl transition border border-stone-200"
            >
              <img src={currentUser.avatar} alt={currentUser.name} className="w-7 h-7 rounded-full object-cover" />
              <div className="text-left hidden lg:block">
                <p className="text-xs font-semibold text-stone-800 leading-tight">{currentUser.name}</p>
                <span className={`text-[10px] px-1.5 py-0.2 rounded font-medium inline-block ${roleLabels[currentUser.role].badge}`}>
                  {roleLabels[currentUser.role].label}
                </span>
              </div>
              <ChevronDown className="w-4 h-4 text-stone-500" />
            </button>

            {showRoleDropdown && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-stone-200 rounded-2xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-4 py-2 border-b border-stone-100">
                  <p className="text-xs text-stone-500">Switch Demo Role (Simulate User):</p>
                </div>
                <div className="py-1">
                  {users.map((u) => (
                    <button
                      key={u.id}
                      onClick={() => {
                        onRoleChange(u.role);
                        setShowRoleDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-xs flex items-center justify-between hover:bg-emerald-50 transition ${currentUser.role === u.role ? 'bg-emerald-50/80 font-semibold text-emerald-900' : 'text-stone-700'}`}
                    >
                      <div className="flex items-center space-x-2">
                        <img src={u.avatar} alt="" className="w-6 h-6 rounded-full object-cover" />
                        <div>
                          <p>{u.name}</p>
                          <span className="text-[10px] text-stone-400 capitalize">{u.role.replace('_', ' ')}</span>
                        </div>
                      </div>
                      {currentUser.role === u.role && <span className="w-2 h-2 bg-emerald-600 rounded-full"></span>}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};
