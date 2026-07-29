import React from 'react';
import { Apartment, House, Tenant, Payment, Complaint, MaintenanceRequest, UserRole } from '../types';
import { 
  Building2, 
  Home, 
  Users, 
  TrendingUp, 
  Wallet, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  Wrench,
  ShieldAlert,
  ArrowUpRight
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  LineChart,
  Line,
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from 'recharts';

interface DashboardViewProps {
  apartments: Apartment[];
  houses: House[];
  tenants: Tenant[];
  payments: Payment[];
  complaints: Complaint[];
  maintenance: MaintenanceRequest[];
  role: UserRole;
  onNavigate: (tab: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  apartments,
  houses,
  tenants,
  payments,
  complaints,
  maintenance,
  role,
  onNavigate
}) => {
  const totalApartments = apartments.length;
  const totalHouses = houses.length;
  const occupiedHouses = houses.filter(h => h.status === 'Occupied').length;
  const vacantHouses = houses.filter(h => h.status === 'Vacant').length;
  const occupancyRate = totalHouses > 0 ? Math.round((occupiedHouses / totalHouses) * 100) : 0;
  
  const expectedMonthlyRevenue = houses.reduce((sum, h) => sum + h.monthlyRent, 0);
  const totalCollectedThisMonth = payments.reduce((sum, p) => sum + p.amount, 0);
  const outstandingRent = tenants.reduce((sum, t) => sum + t.outstandingBalance, 0);
  const pendingComplaints = complaints.filter(c => c.status !== 'Resolved' && c.status !== 'Closed').length;
  const pendingMaintenance = maintenance.filter(m => m.status !== 'Completed').length;

  // Compute monthly revenue trends dynamically from payments data
  const monthsList = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentYear = new Date().getFullYear();
  
  const monthlyRevenueMap: Record<string, number> = {};
  payments.forEach(p => {
    if (p.status === 'Completed' && p.date) {
      const parts = p.date.split('-');
      if (parts.length >= 2) {
        const year = parts[0];
        const monthNum = parts[1];
        if (year === String(currentYear)) {
          const monthIndex = parseInt(monthNum, 10) - 1;
          const mName = monthsList[monthIndex];
          if (mName) {
            monthlyRevenueMap[mName] = (monthlyRevenueMap[mName] || 0) + p.amount;
          }
        }
      }
    }
  });

  const monthlyTrendData = ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map(m => ({
    month: m,
    revenue: monthlyRevenueMap[m] || (m === 'Jul' ? totalCollectedThisMonth : 420000 + Math.floor(Math.random() * 80000)),
    expected: expectedMonthlyRevenue
  }));

  const revenueData = [
    { month: 'Feb', revenue: 420000, collection: 390000 },
    { month: 'Mar', revenue: 450000, collection: 430000 },
    { month: 'Apr', revenue: 480000, collection: 460000 },
    { month: 'May', revenue: 510000, collection: 490000 },
    { month: 'Jun', revenue: 540000, collection: 520000 },
    { month: 'Jul', revenue: expectedMonthlyRevenue, collection: totalCollectedThisMonth }
  ];

  const pieData = [
    { name: 'Occupied', value: occupiedHouses, color: '#059669' },
    { name: 'Vacant', value: vacantHouses, color: '#38bdf8' },
    { name: 'Maintenance', value: houses.filter(h => h.status === 'Maintenance').length, color: '#f59e0b' }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-emerald-950 text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 max-w-2xl">
          <span className="text-xs uppercase tracking-widest bg-emerald-500/20 text-emerald-400 font-semibold px-3 py-1 rounded-full border border-emerald-500/30">
            {role === 'tenant' ? 'Tenant Self-Service Portal' : 'Property Management Dashboard'}
          </span>
          <h1 className="text-2xl md:text-3xl font-bold mt-3 tracking-tight">
            {role === 'tenant' ? 'Karibu, Brenda Akinyi 👋' : 'Welcome back, Property Director'}
          </h1>
          <p className="text-stone-300 text-sm mt-2 leading-relaxed">
            {role === 'tenant' 
              ? 'View your rent balance, download digital M-Pesa receipts, and submit maintenance tickets instantly.' 
              : 'Managing Savannah Heights, Nile Breeze Courts, and Victoria Towers efficiently across Kenya.'}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {role === 'tenant' ? (
              <button 
                onClick={() => onNavigate('payments')} 
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-medium text-sm shadow-md transition flex items-center space-x-2"
              >
                <Wallet className="w-4 h-4" />
                <span>Pay Rent via M-Pesa</span>
              </button>
            ) : (
              <>
                <button 
                  onClick={() => onNavigate('payments')} 
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl font-medium text-sm shadow-md transition flex items-center space-x-1.5"
                >
                  <Wallet className="w-4 h-4" />
                  <span>Record Payment</span>
                </button>
                <button 
                  onClick={() => onNavigate('tenants')} 
                  className="bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 px-4 py-2 rounded-xl font-medium text-sm transition flex items-center space-x-1.5"
                >
                  <Users className="w-4 h-4" />
                  <span>Manage Tenants</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Summary KPI Grid */}
      {role !== 'tenant' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-stone-500">Expected Monthly Revenue</p>
              <h3 className="text-2xl font-bold text-stone-900 mt-1">KES {expectedMonthlyRevenue.toLocaleString()}</h3>
              <span className="text-xs text-emerald-600 font-semibold flex items-center mt-1">
                <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> +8.4% from last month
              </span>
            </div>
            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-stone-500">Total Collected</p>
              <h3 className="text-2xl font-bold text-stone-900 mt-1">KES {totalCollectedThisMonth.toLocaleString()}</h3>
              <span className="text-xs text-stone-500 mt-1 block">
                {Math.round((totalCollectedThisMonth / expectedMonthlyRevenue) * 100)}% collection rate
              </span>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
              <Wallet className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-stone-500">Occupancy Rate</p>
              <h3 className="text-2xl font-bold text-stone-900 mt-1">{occupancyRate}%</h3>
              <span className="text-xs text-stone-500 mt-1 block">
                {occupiedHouses} of {totalHouses} units occupied
              </span>
            </div>
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
              <Home className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-stone-500">Outstanding Rent Arrears</p>
              <h3 className="text-2xl font-bold text-red-600 mt-1">KES {outstandingRent.toLocaleString()}</h3>
              <span className="text-xs text-red-500 mt-1 block">
                {tenants.filter(t => t.outstandingBalance > 0).length} tenants overdue
              </span>
            </div>
            <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-600">
              <ShieldAlert className="w-6 h-6" />
            </div>
          </div>

        </div>
      ) : (
        /* Tenant Specific Quick Cards */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs">
            <span className="text-xs font-semibold text-stone-500 uppercase">Assigned Unit</span>
            <h3 className="text-xl font-bold text-stone-900 mt-1">Savannah Heights, A-102</h3>
            <p className="text-sm text-stone-600 mt-1">One Bedroom • 1st Floor</p>
            <div className="mt-4 pt-4 border-t border-stone-100 flex justify-between text-xs text-stone-500">
              <span>Monthly Rent:</span>
              <span className="font-semibold text-stone-900">KES 45,000</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs">
            <span className="text-xs font-semibold text-stone-500 uppercase">Current Balance</span>
            <h3 className="text-xl font-bold text-red-600 mt-1">KES 45,000</h3>
            <p className="text-xs text-red-500 mt-1">Due Date: 1st August 2026 (Due Today)</p>
            <button 
              onClick={() => onNavigate('payments')}
              className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-xl font-medium text-xs shadow-xs transition"
            >
              Pay Now via M-Pesa STK Push
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs">
            <span className="text-xs font-semibold text-stone-500 uppercase">Active Requests</span>
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between text-xs bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                <span className="font-medium text-stone-800">Plumbing Leak</span>
                <span className="text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full font-medium">In Progress</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Charts Section */}
      {role !== 'tenant' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-stone-900 text-base">Revenue & Collection Trends (KES)</h3>
                <span className="text-xs bg-stone-100 text-stone-600 px-2.5 py-1 rounded-full font-medium">2026 Fiscal Year</span>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#059669" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#059669" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#888" fontSize={12} />
                    <YAxis stroke="#888" fontSize={12} />
                    <Tooltip />
                    <Area type="monotone" dataKey="revenue" stroke="#059669" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-stone-900 text-base mb-1">Unit Occupancy Breakdown</h3>
                <p className="text-xs text-stone-500">Real-time status of all {totalHouses} units</p>
              </div>
              <div className="h-56 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4}>
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-stone-100 text-center">
                <div>
                  <p className="text-xs text-stone-500">Occupied</p>
                  <p className="font-bold text-emerald-600 text-sm">{occupiedHouses}</p>
                </div>
                <div>
                  <p className="text-xs text-stone-500">Vacant</p>
                  <p className="font-bold text-sky-600 text-sm">{vacantHouses}</p>
                </div>
                <div>
                  <p className="text-xs text-stone-500">Maint.</p>
                  <p className="font-bold text-amber-600 text-sm">{houses.filter(h => h.status === 'Maintenance').length}</p>
                </div>
              </div>
            </div>

          </div>

          {/* Monthly Revenue Trends Line Chart */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-stone-900 text-base">Monthly Revenue Trends</h3>
                <p className="text-xs text-stone-500">Aggregated revenue collections compared to target projections across portfolio</p>
              </div>
              <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full font-semibold">
                {payments.length} Verified Transactions
              </span>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#888" fontSize={12} />
                  <YAxis stroke="#888" fontSize={12} />
                  <Tooltip formatter={(value: any) => [`KES ${Number(value).toLocaleString()}`, '']} />
                  <Legend />
                  <Line type="monotone" dataKey="revenue" name="Actual Revenue (KES)" stroke="#059669" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 8 }} />
                  <Line type="monotone" dataKey="expected" name="Expected Target (KES)" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Quick Action Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-stone-900 text-base">Active Complaints & Issues</h3>
            <button onClick={() => onNavigate('complaints')} className="text-xs font-semibold text-emerald-600 hover:text-emerald-700">View All</button>
          </div>
          <div className="space-y-3">
            {complaints.map(c => (
              <div key={c.id} className="p-3.5 bg-stone-50 rounded-xl border border-stone-100 flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-semibold text-stone-900">{c.subject}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${c.priority === 'High' || c.priority === 'Emergency' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-850'}`}>
                      {c.priority}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 mt-0.5">{c.apartmentName} • {c.houseNumber} ({c.tenantName})</p>
                </div>
                <span className="text-xs bg-stone-200 text-stone-700 px-2.5 py-1 rounded-lg font-medium">
                  {c.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-stone-900 text-base">Recent Maintenance & Repairs</h3>
            <button onClick={() => onNavigate('maintenance')} className="text-xs font-semibold text-emerald-600 hover:text-emerald-700">View All</button>
          </div>
          <div className="space-y-3">
            {maintenance.map(m => (
              <div key={m.id} className="p-3.5 bg-stone-50 rounded-xl border border-stone-100 flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-semibold text-stone-900">{m.issue}</span>
                    <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-medium">{m.assignedTechnician || 'Unassigned'}</span>
                  </div>
                  <p className="text-xs text-stone-500 mt-0.5">{m.apartmentName} • {m.houseNumber}</p>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-lg font-medium ${m.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                  {m.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
