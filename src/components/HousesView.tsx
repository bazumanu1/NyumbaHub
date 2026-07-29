import React, { useState } from 'react';
import { House, Apartment, HouseType, HouseStatus } from '../types';
import { Home, Plus, Search, Filter, CheckCircle2, AlertCircle, Zap, Droplets, Wifi } from 'lucide-react';

interface HousesViewProps {
  houses: House[];
  apartments: Apartment[];
  onAddHouse: (house: House) => void;
}

export const HousesView: React.FC<HousesViewProps> = ({ houses, apartments, onAddHouse }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [apartmentId, setApartmentId] = useState(apartments[0]?.id || '');
  const [houseNumber, setHouseNumber] = useState('');
  const [houseType, setHouseType] = useState<HouseType>('One Bedroom');
  const [monthlyRent, setMonthlyRent] = useState(45000);
  const [securityDeposit, setSecurityDeposit] = useState(45000);
  const [floorNumber, setFloorNumber] = useState(1);
  const [block, setBlock] = useState('Block A');
  const [waterMeterNumber, setWaterMeterNumber] = useState('');
  const [electricityMeterNumber, setElectricityMeterNumber] = useState('');

  const filteredHouses = houses.filter(h => {
    const matchesSearch = h.houseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          h.apartmentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (h.tenantName && h.tenantName.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'All' || h.status === statusFilter;
    const matchesType = typeFilter === 'All' || h.houseType === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleAddHouse = (e: React.FormEvent) => {
    e.preventDefault();
    const apt = apartments.find(a => a.id === apartmentId);
    const newHouse: House = {
      id: `hse-${Date.now()}`,
      apartmentId,
      apartmentName: apt ? apt.name : 'Savannah Heights',
      houseNumber,
      houseType,
      monthlyRent: Number(monthlyRent),
      securityDeposit: Number(securityDeposit),
      floorNumber: Number(floorNumber),
      block,
      waterMeterNumber: waterMeterNumber || `WM-${Math.floor(Math.random() * 90000 + 10000)}`,
      electricityMeterNumber: electricityMeterNumber || `EM-${Math.floor(Math.random() * 900000 + 100000)}`,
      internetAvailable: true,
      balcony: true,
      furnished: false,
      squareFeet: 750,
      status: 'Vacant'
    };
    onAddHouse(newHouse);
    setShowAddModal(false);
    setHouseNumber('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 tracking-tight">House & Unit Management</h1>
          <p className="text-sm text-stone-500">Manage rent amounts, meters, parking slots, and unit occupancies.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl font-medium text-sm shadow-md transition flex items-center space-x-2 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Unit</span>
        </button>
      </div>

      {/* Filters and Search */}
      <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input 
            type="text" 
            placeholder="Search house number, tenant..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <select 
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-medium text-stone-700 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Occupied">Occupied</option>
            <option value="Vacant">Vacant</option>
            <option value="Maintenance">Maintenance</option>
          </select>

          <select 
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className="bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-medium text-stone-700 focus:outline-none"
          >
            <option value="All">All House Types</option>
            <option value="Bedsitter">Bedsitter</option>
            <option value="Studio Apartment">Studio Apartment</option>
            <option value="One Bedroom">One Bedroom</option>
            <option value="Two Bedroom">Two Bedroom</option>
            <option value="Three Bedroom">Three Bedroom</option>
          </select>
        </div>
      </div>

      {/* Houses Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-stone-500 text-xs font-semibold uppercase tracking-wider">
                <th className="p-4">House Number</th>
                <th className="p-4">Apartment & Block</th>
                <th className="p-4">Type</th>
                <th className="p-4">Monthly Rent</th>
                <th className="p-4">Meters</th>
                <th className="p-4">Status</th>
                <th className="p-4">Assigned Tenant</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-sm">
              {filteredHouses.map((h) => (
                <tr key={h.id} className="hover:bg-stone-50/80 transition">
                  <td className="p-4 font-bold text-stone-900 flex items-center space-x-2">
                    <Home className="w-4 h-4 text-emerald-600" />
                    <span>{h.houseNumber}</span>
                  </td>
                  <td className="p-4">
                    <p className="font-semibold text-stone-800">{h.apartmentName}</p>
                    <span className="text-xs text-stone-500">{h.block} • Floor {h.floorNumber}</span>
                  </td>
                  <td className="p-4 text-stone-700 font-medium">{h.houseType}</td>
                  <td className="p-4 font-bold text-stone-900">KES {h.monthlyRent.toLocaleString()}</td>
                  <td className="p-4 text-xs text-stone-500 space-y-0.5">
                    <div className="flex items-center"><Droplets className="w-3 h-3 text-sky-500 mr-1" /> {h.waterMeterNumber}</div>
                    <div className="flex items-center"><Zap className="w-3 h-3 text-amber-500 mr-1" /> {h.electricityMeterNumber}</div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${h.status === 'Occupied' ? 'bg-emerald-100 text-emerald-800' : h.status === 'Vacant' ? 'bg-sky-100 text-sky-800' : 'bg-amber-100 text-amber-800'}`}>
                      {h.status}
                    </span>
                  </td>
                  <td className="p-4">
                    {h.tenantName ? (
                      <span className="font-semibold text-stone-900">{h.tenantName}</span>
                    ) : (
                      <span className="text-xs text-stone-400 italic">Unassigned (Vacant)</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add House Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl animate-in fade-in zoom-in-95">
            <h3 className="text-lg font-bold text-stone-900 mb-4">Add New Rental Unit</h3>
            <form onSubmit={handleAddHouse} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Select Apartment</label>
                <select 
                  value={apartmentId} 
                  onChange={e => setApartmentId(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {apartments.map(a => (
                    <option key={a.id} value={a.id}>{a.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">House Number</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. C-402" 
                    value={houseNumber} 
                    onChange={e => setHouseNumber(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">House Type</label>
                  <select 
                    value={houseType} 
                    onChange={e => setHouseType(e.target.value as HouseType)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Single Room">Single Room</option>
                    <option value="Bedsitter">Bedsitter</option>
                    <option value="Studio Apartment">Studio Apartment</option>
                    <option value="One Bedroom">One Bedroom</option>
                    <option value="Two Bedroom">Two Bedroom</option>
                    <option value="Three Bedroom">Three Bedroom</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Monthly Rent (KES)</label>
                  <input 
                    type="number" 
                    required
                    value={monthlyRent} 
                    onChange={e => {
                      const val = Number(e.target.value);
                      setMonthlyRent(val);
                      setSecurityDeposit(val);
                    }}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Security Deposit (KES)</label>
                  <input 
                    type="number" 
                    required
                    value={securityDeposit} 
                    onChange={e => setSecurityDeposit(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Block / Wing</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Block B" 
                    value={block} 
                    onChange={e => setBlock(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Floor Number</label>
                  <input 
                    type="number" 
                    value={floorNumber} 
                    onChange={e => setFloorNumber(Number(e.target.value))}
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
                  Save House Unit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
