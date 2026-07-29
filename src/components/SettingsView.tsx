import React from 'react';
import { Settings, Shield, Smartphone, Bell, Database } from 'lucide-react';

export const SettingsView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-stone-900 tracking-tight">System Configuration & Security</h1>
        <p className="text-sm text-stone-500">Configure Daraja API, SMS notifications, RBAC permissions, and automated backups.</p>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-6">
        <div className="flex items-center space-x-3 pb-4 border-b border-stone-100">
          <Smartphone className="w-6 h-6 text-emerald-600" />
          <div>
            <h3 className="font-bold text-stone-900 text-base">Safaricom Daraja API Integration</h3>
            <p className="text-xs text-stone-500">Connected to production Paybill 247247 & STK Push webhook</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold text-stone-700 mb-1">Consumer Key</label>
            <input type="password" readOnly value="************************" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2" />
          </div>
          <div>
            <label className="block font-semibold text-stone-700 mb-1">Passkey</label>
            <input type="password" readOnly value="************************" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-6">
        <div className="flex items-center space-x-3 pb-4 border-b border-stone-100">
          <Shield className="w-6 h-6 text-indigo-600" />
          <div>
            <h3 className="font-bold text-stone-900 text-base">Enterprise Security & Access Control</h3>
            <p className="text-xs text-stone-500">Role-Based Access Control (RBAC) and JWT active sessions</p>
          </div>
        </div>
        <div className="flex items-center justify-between text-sm py-2">
          <div>
            <p className="font-semibold text-stone-800">Two-Factor Authentication (2FA)</p>
            <p className="text-xs text-stone-500">Require OTP verification via SMS for staff logins</p>
          </div>
          <input type="checkbox" defaultChecked className="w-4 h-4 text-emerald-600 rounded" />
        </div>
      </div>
    </div>
  );
};
