import React, { useState } from 'react';
import { Payment, Tenant } from '../types';
import { CreditCard, Wallet, CheckCircle2, Download, Printer, Smartphone, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PaymentsViewProps {
  payments: Payment[];
  tenants: Tenant[];
  onAddPayment: (payment: Payment) => void;
}

export const PaymentsView: React.FC<PaymentsViewProps> = ({ payments, tenants, onAddPayment }) => {
  const [showPayModal, setShowPayModal] = useState(false);
  const [selectedTenantId, setSelectedTenantId] = useState(tenants[0]?.id || '');
  const [amount, setAmount] = useState(45000);
  const [paymentMethod, setPaymentMethod] = useState<'M-Pesa STK Push' | 'M-Pesa Paybill' | 'Visa/Mastercard'>('M-Pesa STK Push');
  const [phoneNumber, setPhoneNumber] = useState('+254 712 345 678');
  
  // STK Push workflow states
  const [stkStep, setStkStep] = useState<'form' | 'waiting' | 'success'>('form');
  const [lastReceipt, setLastReceipt] = useState<Payment | null>(null);

  const handleInitiatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === 'M-Pesa STK Push') {
      setStkStep('waiting');
      // Simulate Safaricom STK Push confirmation after 3 seconds
      setTimeout(() => {
        const tenant = tenants.find(t => t.id === selectedTenantId) || tenants[0];
        const newPayment: Payment = {
          id: `pay-${Date.now()}`,
          receiptNumber: `NH-RCP-2026-${Math.floor(Math.random() * 9000 + 1000)}`,
          tenantId: tenant.id,
          tenantName: tenant.fullName,
          apartmentName: tenant.apartmentName,
          houseNumber: tenant.houseNumber,
          amount: Number(amount),
          balanceAfter: Math.max(0, tenant.outstandingBalance - Number(amount)),
          paymentMethod: 'M-Pesa STK Push',
          transactionReference: `MPESA-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
          status: 'Completed',
          date: new Date().toISOString().split('T')[0],
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          phoneNumber
        };
        onAddPayment(newPayment);
        setLastReceipt(newPayment);
        setStkStep('success');
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }, 3500);
    } else {
      // Instant Card / Paybill payment
      const tenant = tenants.find(t => t.id === selectedTenantId) || tenants[0];
      const newPayment: Payment = {
        id: `pay-${Date.now()}`,
        receiptNumber: `NH-RCP-2026-${Math.floor(Math.random() * 9000 + 1000)}`,
        tenantId: tenant.id,
        tenantName: tenant.fullName,
        apartmentName: tenant.apartmentName,
        houseNumber: tenant.houseNumber,
        amount: Number(amount),
        balanceAfter: Math.max(0, tenant.outstandingBalance - Number(amount)),
        paymentMethod: paymentMethod,
        transactionReference: `TRX-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
        status: 'Completed',
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      onAddPayment(newPayment);
      setLastReceipt(newPayment);
      setStkStep('success');
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 tracking-tight">Rent Payments & M-Pesa Integration</h1>
          <p className="text-sm text-stone-500">Secure Daraja STK push payments, automatic receipt generation, and transaction history.</p>
        </div>
        <button 
          onClick={() => { setStkStep('form'); setShowPayModal(true); }}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-medium text-sm shadow-md transition flex items-center space-x-2 self-start"
        >
          <Wallet className="w-4 h-4" />
          <span>Pay Rent Now</span>
        </button>
      </div>

      {/* Payment Gateway Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-stone-900 to-teal-950 text-white rounded-3xl p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="text-xs bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full font-semibold border border-emerald-500/30">
              Safaricom Daraja API Active 🟢
            </span>
            <span className="text-xs bg-sky-500/20 text-sky-400 px-3 py-1 rounded-full font-semibold border border-sky-500/30">
              Paybill: 247247
            </span>
          </div>
          <h2 className="text-xl font-bold">Instant M-Pesa STK Push & Automated Reconciliation</h2>
          <p className="text-xs text-stone-300 max-w-xl">
            Tenants receive an instant M-Pesa prompt on their phone, enter their PIN, and receive an instant cryptographic digital receipt while the ledger updates automatically.
          </p>
        </div>
        <button 
          onClick={() => { setStkStep('form'); setShowPayModal(true); }}
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg transition whitespace-nowrap flex items-center space-x-2"
        >
          <span>Initiate M-Pesa Push</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Payment History Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-stone-100 flex items-center justify-between">
          <h3 className="font-bold text-stone-900 text-base">Recent Rent Transactions</h3>
          <span className="text-xs text-stone-500">Showing all verified payments</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-stone-500 text-xs font-semibold uppercase tracking-wider">
                <th className="p-4">Receipt No.</th>
                <th className="p-4">Tenant & Unit</th>
                <th className="p-4">Amount Paid</th>
                <th className="p-4">Payment Method</th>
                <th className="p-4">Transaction Ref</th>
                <th className="p-4">Date & Time</th>
                <th className="p-4">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-sm">
              {payments.map((p) => (
                <tr key={p.id} className="hover:bg-stone-50/80 transition">
                  <td className="p-4 font-mono font-bold text-emerald-700 text-xs">{p.receiptNumber}</td>
                  <td className="p-4">
                    <p className="font-semibold text-stone-900">{p.tenantName}</p>
                    <span className="text-xs text-stone-500">{p.apartmentName} • {p.houseNumber}</span>
                  </td>
                  <td className="p-4 font-bold text-stone-900">KES {p.amount.toLocaleString()}</td>
                  <td className="p-4">
                    <span className="text-xs bg-stone-100 text-stone-800 px-2.5 py-1 rounded-full font-medium">
                      {p.paymentMethod}
                    </span>
                  </td>
                  <td className="p-4 font-mono text-xs text-stone-600">{p.transactionReference}</td>
                  <td className="p-4 text-xs text-stone-500">{p.date} at {p.time}</td>
                  <td className="p-4">
                    <button 
                      onClick={() => { setLastReceipt(p); setStkStep('success'); setShowPayModal(true); }}
                      className="text-xs bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-xl font-medium transition flex items-center space-x-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Receipt</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment / STK Modal */}
      {showPayModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl animate-in fade-in zoom-in-95">
            
            {stkStep === 'form' && (
              <form onSubmit={handleInitiatePayment} className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                  <h3 className="text-lg font-bold text-stone-900">In-App Rent Payment Gateway</h3>
                  <button type="button" onClick={() => setShowPayModal(false)} className="text-stone-400 font-bold">✕</button>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Select Tenant / House</label>
                  <select 
                    value={selectedTenantId} 
                    onChange={e => {
                      setSelectedTenantId(e.target.value);
                      const t = tenants.find(x => x.id === e.target.value);
                      if (t) setAmount(t.monthlyRent);
                    }}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {tenants.map(t => (
                      <option key={t.id} value={t.id}>{t.fullName} ({t.apartmentName} - {t.houseNumber})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Payment Method</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('M-Pesa STK Push')}
                      className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center space-y-1 transition ${paymentMethod === 'M-Pesa STK Push' ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : 'border-stone-200 text-stone-700'}`}
                    >
                      <Smartphone className="w-5 h-5 text-emerald-600" />
                      <span>M-Pesa STK</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('M-Pesa Paybill')}
                      className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center space-y-1 transition ${paymentMethod === 'M-Pesa Paybill' ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : 'border-stone-200 text-stone-700'}`}
                    >
                      <Wallet className="w-5 h-5 text-emerald-600" />
                      <span>Paybill 247</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('Visa/Mastercard')}
                      className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center space-y-1 transition ${paymentMethod === 'Visa/Mastercard' ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : 'border-stone-200 text-stone-700'}`}
                    >
                      <CreditCard className="w-5 h-5 text-emerald-600" />
                      <span>Visa/Card</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Amount to Pay (KES)</label>
                  <input 
                    type="number" 
                    required
                    value={amount} 
                    onChange={e => setAmount(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm font-bold text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {paymentMethod === 'M-Pesa STK Push' && (
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">M-Pesa Phone Number</label>
                    <input 
                      type="text" 
                      required
                      value={phoneNumber} 
                      onChange={e => setPhoneNumber(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <p className="text-[11px] text-stone-500 mt-1">You will receive an M-Pesa prompt on your phone to enter your PIN.</p>
                  </div>
                )}

                <div className="flex justify-end space-x-3 pt-3">
                  <button 
                    type="button" 
                    onClick={() => setShowPayModal(false)}
                    className="px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-100 rounded-xl transition"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center space-x-2"
                  >
                    <span>Authorize Payment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {stkStep === 'waiting' && (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                  <Smartphone className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-stone-900">Check Your Phone for M-Pesa Prompt</h3>
                <p className="text-sm text-stone-500 max-w-xs mx-auto">
                  We have sent an STK push request to <span className="font-bold text-stone-800">{phoneNumber}</span>. Enter your M-Pesa PIN to complete KES {amount.toLocaleString()}.
                </p>
                <div className="w-48 h-2 bg-stone-100 rounded-full mx-auto overflow-hidden">
                  <div className="w-full h-full bg-emerald-600 animate-pulse"></div>
                </div>
              </div>
            )}

            {stkStep === 'success' && lastReceipt && (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-stone-900">Rent Payment Successful!</h3>
                  <p className="text-xs text-stone-500">Digital receipt generated and tenant ledger updated instantly.</p>
                </div>

                {/* Printable Receipt Card */}
                <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200 space-y-3 font-mono text-xs">
                  <div className="text-center pb-3 border-b border-dashed border-stone-300">
                    <p className="font-bold text-sm text-stone-900">NYUMBAHUB PROPERTIES LTD</p>
                    <p className="text-[10px] text-stone-500">Official Digital Rent Receipt</p>
                  </div>
                  <div className="space-y-1.5 text-stone-700">
                    <div className="flex justify-between"><span>Receipt No:</span><span className="font-bold">{lastReceipt.receiptNumber}</span></div>
                    <div className="flex justify-between"><span>Tenant:</span><span className="font-bold">{lastReceipt.tenantName}</span></div>
                    <div className="flex justify-between"><span>Apartment:</span><span>{lastReceipt.apartmentName} ({lastReceipt.houseNumber})</span></div>
                    <div className="flex justify-between"><span>Method:</span><span>{lastReceipt.paymentMethod}</span></div>
                    <div className="flex justify-between"><span>Ref ID:</span><span>{lastReceipt.transactionReference}</span></div>
                    <div className="flex justify-between"><span>Date/Time:</span><span>{lastReceipt.date} {lastReceipt.time}</span></div>
                    <div className="pt-2 border-t border-stone-200 flex justify-between font-bold text-sm text-stone-900">
                      <span>Amount Paid:</span>
                      <span className="text-emerald-700">KES {lastReceipt.amount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button 
                    onClick={() => window.print()}
                    className="flex-1 bg-stone-900 hover:bg-stone-800 text-white py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Receipt</span>
                  </button>
                  <button 
                    onClick={() => setShowPayModal(false)}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-semibold transition"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
