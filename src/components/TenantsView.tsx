import React, { useState } from 'react';
import { Tenant } from '../types';
import { Users, Search, Phone, Mail, FileText, ShieldCheck, UserCheck, Plus } from 'lucide-react';

interface TenantsViewProps {
  tenants: Tenant[];
  onAddTenant: (tenant: Tenant) => void;
}

export const TenantsView: React.FC<TenantsViewProps> = ({ tenants, onAddTenant }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Add tenant state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+254 7');
  const [email, setEmail] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [kraPin, setKraPin] = useState('');
  const [occupation, setOccupation] = useState('');
  const [houseNumber, setHouseNumber] = useState('A-103');
  const [monthlyRent, setMonthlyRent] = useState(35000);

  const filteredTenants = tenants.filter(t => 
    t.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.phone.includes(searchTerm) ||
    t.houseNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTenant: Tenant = {
      id: `tnt-${Date.now()}`,
      fullName,
      passportPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      nationalId,
      kraPin: kraPin || 'A009999999Z',
      phone,
      email: email || `${fullName.toLowerCase().replace(' ', '')}@gmail.com`,
      occupation: occupation || 'Professional',
      employer: 'Corporate Org',
      emergencyContact: { name: 'Next of Kin', phone: '+254 700 000 000', relation: 'Family' },
      nextOfKin: { name: 'Relative', phone: '+254 700 000 000', relation: 'Parent' },
      moveInDate: new Date().toISOString().split('T')[0],
      leaseStartDate: new Date().toISOString().split('T')[0],
      leaseEndDate: '2027-07-28',
      apartmentId: 'apt-1',
      apartmentName: 'Savannah Heights Apartments',
      houseNumber,
      houseType: 'One Bedroom',
      monthlyRent: Number(monthlyRent),
      depositPaid: Number(monthlyRent),
      leaseStatus: 'Active',
      currentBalance: Number(monthlyRent),
      outstandingBalance: Number(monthlyRent),
      nextDueDate: '2026-08-01',
      paymentStatus: 'Due Today'
    };
    onAddTenant(newTenant);
    setShowAddModal(false);
    setFullName('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 tracking-tight">Tenant Directory & Leases</h1>
          <p className="text-sm text-stone-500">Manage tenant profiles, KRA PINs, National IDs, and lease agreements.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl font-medium text-sm shadow-md transition flex items-center space-x-2 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Tenant</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs flex items-center justify-between">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input 
            type="text" 
            placeholder="Search by tenant name, phone, house number..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <span className="text-xs text-stone-500 hidden sm:inline-block">Total Active Tenants: {tenants.length}</span>
      </div>

      {/* Tenants Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-stone-500 text-xs font-semibold uppercase tracking-wider">
                <th className="p-4">Tenant Name</th>
                <th className="p-4">Apartment & Unit</th>
                <th className="p-4">Contact & ID</th>
                <th className="p-4">Monthly Rent</th>
                <th className="p-4">Rent Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-sm">
              {filteredTenants.map((t) => (
                <tr key={t.id} className="hover:bg-stone-50/80 transition">
                  <td className="p-4 flex items-center space-x-3">
                    <img src={t.passportPhoto} alt="" className="w-10 h-10 rounded-full object-cover shadow-xs" />
                    <div>
                      <p className="font-bold text-stone-900">{t.fullName}</p>
                      <span className="text-xs text-stone-500">{t.occupation}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="font-semibold text-stone-800">{t.apartmentName}</p>
                    <span className="text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">
                      Unit {t.houseNumber} ({t.houseType})
                    </span>
                  </td>
                  <td className="p-4 text-xs text-stone-600 space-y-0.5">
                    <div className="flex items-center"><Phone className="w-3 h-3 text-stone-400 mr-1" /> {t.phone}</div>
                    <div className="flex items-center"><ShieldCheck className="w-3 h-3 text-stone-400 mr-1" /> ID: {t.nationalId} | KRA: {t.kraPin}</div>
                  </td>
                  <td className="p-4 font-bold text-stone-900">KES {t.monthlyRent.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${t.paymentStatus === 'Paid' ? 'bg-emerald-100 text-emerald-800' : t.paymentStatus === 'Due Today' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'}`}>
                      {t.paymentStatus}
                    </span>
                  </td>
                  <td className="p-4">
                    <button 
                      onClick={() => setSelectedTenant(t)}
                      className="text-xs bg-stone-100 hover:bg-stone-200 text-stone-800 px-3 py-1.5 rounded-xl font-medium transition"
                    >
                      View Profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tenant Profile Modal */}
      {selectedTenant && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto space-y-6">
            
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <img src={selectedTenant.passportPhoto} alt="" className="w-16 h-16 rounded-2xl object-cover shadow-md" />
                <div>
                  <h3 className="text-xl font-bold text-stone-900">{selectedTenant.fullName}</h3>
                  <p className="text-xs text-stone-500">{selectedTenant.occupation} at {selectedTenant.employer}</p>
                  <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-medium inline-block mt-1">
                    Lease: {selectedTenant.leaseStatus}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setSelectedTenant(null)}
                className="text-stone-400 hover:text-stone-700 font-bold text-lg p-2"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 bg-stone-50 p-4 rounded-2xl border border-stone-200 text-xs">
              <div>
                <span className="text-stone-500 block">Phone Number</span>
                <span className="font-semibold text-stone-900 text-sm">{selectedTenant.phone}</span>
              </div>
              <div>
                <span className="text-stone-500 block">Email Address</span>
                <span className="font-semibold text-stone-900 text-sm">{selectedTenant.email}</span>
              </div>
              <div>
                <span className="text-stone-500 block">National ID / Passport</span>
                <span className="font-semibold text-stone-900 text-sm">{selectedTenant.nationalId}</span>
              </div>
              <div>
                <span className="text-stone-500 block">KRA PIN</span>
                <span className="font-semibold text-stone-900 text-sm">{selectedTenant.kraPin}</span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-sm text-stone-900">Lease & Unit Details</h4>
              <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-stone-500">Apartment:</span>
                  <span className="font-semibold text-stone-900">{selectedTenant.apartmentName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">House Number:</span>
                  <span className="font-semibold text-stone-900">{selectedTenant.houseNumber} ({selectedTenant.houseType})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Monthly Rent:</span>
                  <span className="font-semibold text-stone-900">KES {selectedTenant.monthlyRent.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Lease Period:</span>
                  <span className="font-semibold text-stone-900">{selectedTenant.leaseStartDate} to {selectedTenant.leaseEndDate}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button 
                onClick={() => setSelectedTenant(null)}
                className="px-5 py-2.5 bg-stone-900 text-white text-xs font-medium rounded-xl shadow-md hover:bg-stone-800 transition"
              >
                Close Profile
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Register Tenant Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl animate-in fade-in zoom-in-95">
            <h3 className="text-lg font-bold text-stone-900 mb-4">Onboard New Tenant</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Kevin Omondi" 
                  value={fullName} 
                  onChange={e => setFullName(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Phone Number (M-Pesa)</label>
                  <input 
                    type="text" 
                    required
                    value={phone} 
                    onChange={e => setPhone(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">National ID Number</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. 33445566" 
                    value={nationalId} 
                    onChange={e => setNationalId(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">KRA PIN</label>
                  <input 
                    type="text" 
                    placeholder="e.g. A001234567Y" 
                    value={kraPin} 
                    onChange={e => setKraPin(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Occupation</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Accountant" 
                    value={occupation} 
                    onChange={e => setOccupation(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Assigned House</label>
                  <input 
                    type="text" 
                    value={houseNumber} 
                    onChange={e => setHouseNumber(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Monthly Rent (KES)</label>
                  <input 
                    type="number" 
                    value={monthlyRent} 
                    onChange={e => setMonthlyRent(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-3">
                <button 
                  type="button" 
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-100 rounded-xl transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-xl shadow-md transition"
                >
                  Complete Registration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
