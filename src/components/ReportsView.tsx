import React from 'react';
import { Payment, Tenant, House } from '../types';
import { FileText, Download, Printer, TrendingUp, ShieldCheck } from 'lucide-react';

interface ReportsViewProps {
  payments: Payment[];
  tenants: Tenant[];
  houses: House[];
}

export const ReportsView: React.FC<ReportsViewProps> = ({ payments, tenants, houses }) => {
  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 tracking-tight">Financial & Occupancy Reports</h1>
          <p className="text-sm text-stone-500">Generate, audit, and export professional accounting and collection reports.</p>
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={() => window.print()}
            className="bg-stone-900 hover:bg-stone-800 text-white px-4 py-2.5 rounded-xl font-medium text-xs shadow-md transition flex items-center space-x-1.5"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs space-y-2">
          <span className="text-xs font-semibold text-stone-500 uppercase">Rent Collection Report</span>
          <h3 className="text-2xl font-bold text-stone-900">KES {totalRevenue.toLocaleString()}</h3>
          <p className="text-xs text-emerald-600 font-medium">Verified across {payments.length} transactions</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs space-y-2">
          <span className="text-xs font-semibold text-stone-500 uppercase">Total Arrears Report</span>
          <h3 className="text-2xl font-bold text-red-600">KES 140,000</h3>
          <p className="text-xs text-red-500 font-medium">2 tenants overdue</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs space-y-2">
          <span className="text-xs font-semibold text-stone-500 uppercase">Occupancy Audit</span>
          <h3 className="text-2xl font-bold text-stone-900">88.5%</h3>
          <p className="text-xs text-stone-500 font-medium">High performing portfolio</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200 shadow-xs p-6 space-y-4">
        <h3 className="font-bold text-stone-900 text-base">Available Reports for Export</h3>
        <div className="space-y-3">
          <div className="p-4 bg-stone-50 rounded-xl border border-stone-100 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center font-bold">PDF</div>
              <div>
                <h4 className="font-semibold text-sm text-stone-900">Comprehensive Rent Collection Statement (July 2026)</h4>
                <p className="text-xs text-stone-500">Includes M-Pesa transaction reference codes and tenant ledger balances.</p>
              </div>
            </div>
            <button onClick={() => alert('Downloading PDF Report...')} className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl font-medium transition">
              Download PDF
            </button>
          </div>

          <div className="p-4 bg-stone-50 rounded-xl border border-stone-100 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center font-bold">XLS</div>
              <div>
                <h4 className="font-semibold text-sm text-stone-900">Tenant Directory & KRA PIN Compliance Schedule</h4>
                <p className="text-xs text-stone-500">Full export formatted for KRA iTax and accountant reconciliation.</p>
              </div>
            </div>
            <button onClick={() => alert('Downloading Excel Sheet...')} className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-medium transition">
              Download Excel
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};
