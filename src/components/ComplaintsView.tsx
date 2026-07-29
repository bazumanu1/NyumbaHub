import React, { useState } from 'react';
import { Complaint, ComplaintMessage } from '../types';
import { MessageSquareWarning, Send, Plus, ShieldCheck, User } from 'lucide-react';

interface ComplaintsViewProps {
  complaints: Complaint[];
  onAddComplaint: (comp: Complaint) => void;
  onAddMessage: (complaintId: string, message: ComplaintMessage) => void;
}

export const ComplaintsView: React.FC<ComplaintsViewProps> = ({ complaints, onAddComplaint, onAddMessage }) => {
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(complaints[0] || null);
  const [replyText, setReplyText] = useState('');
  const [showNewModal, setShowNewModal] = useState(false);

  // New complaint form
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState<'Plumbing' | 'Electricity' | 'Water' | 'Security' | 'General'>('Plumbing');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High' | 'Emergency'>('Medium');
  const [description, setDescription] = useState('');

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedComplaint) return;
    const newMsg: ComplaintMessage = {
      id: `msg-${Date.now()}`,
      senderId: 'usr-3',
      senderName: 'Sarah Ochieng (Manager)',
      senderRole: 'Property Manager',
      message: replyText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' Today'
    };
    onAddMessage(selectedComplaint.id, newMsg);
    setReplyText('');
    setSelectedComplaint({
      ...selectedComplaint,
      messages: [...selectedComplaint.messages, newMsg]
    });
  };

  const handleCreateComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    const newComp: Complaint = {
      id: `cmp-${Date.now()}`,
      tenantId: 'tnt-2',
      tenantName: 'Brenda Akinyi',
      apartmentName: 'Savannah Heights Apartments',
      houseNumber: 'A-102',
      subject,
      category,
      priority,
      status: 'Submitted',
      dateSubmitted: 'Just now',
      messages: [
        {
          id: `msg-${Date.now()}`,
          senderId: 'tnt-2',
          senderName: 'Brenda Akinyi',
          senderRole: 'Tenant',
          message: description,
          timestamp: 'Just now'
        }
      ]
    };
    onAddComplaint(newComp);
    setShowNewModal(false);
    setSubject('');
    setDescription('');
    setSelectedComplaint(newComp);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 tracking-tight">Complaint & Maintenance Messaging</h1>
          <p className="text-sm text-stone-500">Real-time threaded conversation between tenants and property management.</p>
        </div>
        <button 
          onClick={() => setShowNewModal(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl font-medium text-sm shadow-md transition flex items-center space-x-2 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Submit New Complaint</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[650px]">
        
        {/* Left list of complaints */}
        <div className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-y-auto divide-y divide-stone-100">
          <div className="p-4 bg-stone-50 font-semibold text-xs text-stone-600 uppercase">
            Active Tickets ({complaints.length})
          </div>
          {complaints.map(c => (
            <div 
              key={c.id}
              onClick={() => setSelectedComplaint(c)}
              className={`p-4 cursor-pointer transition ${selectedComplaint?.id === c.id ? 'bg-emerald-50/70 border-l-4 border-emerald-600' : 'hover:bg-stone-50'}`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-stone-900">{c.category}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${c.priority === 'High' || c.priority === 'Emergency' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}`}>
                  {c.priority}
                </span>
              </div>
              <p className="text-xs font-semibold text-stone-800 line-clamp-1">{c.subject}</p>
              <p className="text-[11px] text-stone-500 mt-1">{c.tenantName} • {c.houseNumber}</p>
            </div>
          ))}
        </div>

        {/* Right chat thread */}
        <div className="bg-white rounded-2xl border border-stone-200 shadow-xs lg:col-span-2 flex flex-col justify-between overflow-hidden">
          {selectedComplaint ? (
            <>
              {/* Header */}
              <div className="p-4 border-b border-stone-200 bg-stone-50 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-stone-900 text-sm">{selectedComplaint.subject}</h3>
                  <p className="text-xs text-stone-500">{selectedComplaint.apartmentName} • Unit {selectedComplaint.houseNumber} ({selectedComplaint.tenantName})</p>
                </div>
                <span className="text-xs bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-semibold">
                  {selectedComplaint.status}
                </span>
              </div>

              {/* Messages Body */}
              <div className="p-4 flex-1 overflow-y-auto space-y-4 bg-stone-50/50">
                {selectedComplaint.messages.map(m => (
                  <div key={m.id} className={`flex flex-col ${m.senderRole === 'Tenant' ? 'items-start' : 'items-end'}`}>
                    <div className="flex items-center space-x-1 mb-1">
                      <span className="text-[11px] font-semibold text-stone-700">{m.senderName}</span>
                      <span className="text-[10px] text-stone-400">• {m.timestamp}</span>
                    </div>
                    <div className={`p-3.5 rounded-2xl text-xs max-w-md ${m.senderRole === 'Tenant' ? 'bg-white border border-stone-200 text-stone-800 rounded-tl-xs' : 'bg-emerald-600 text-white rounded-tr-xs shadow-xs'}`}>
                      {m.message}
                    </div>
                  </div>
                ))}
              </div>

              {/* Reply Input */}
              <form onSubmit={handleSendReply} className="p-3 border-t border-stone-200 bg-white flex items-center space-x-2">
                <input 
                  type="text" 
                  placeholder="Type your response to tenant..." 
                  value={replyText}
                  onChange={e => setReplyText(e.target.value)}
                  className="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button 
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 rounded-xl transition shadow-sm"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-stone-400 text-sm">
              Select a complaint ticket to view conversation
            </div>
          )}
        </div>

      </div>

      {/* New Complaint Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl animate-in fade-in zoom-in-95">
            <h3 className="text-lg font-bold text-stone-900 mb-4">Submit Complaint Ticket</h3>
            <form onSubmit={handleCreateComplaint} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Category</label>
                <select 
                  value={category} 
                  onChange={e => setCategory(e.target.value as any)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Plumbing">Plumbing</option>
                  <option value="Electricity">Electricity</option>
                  <option value="Water">Water</option>
                  <option value="Security">Security</option>
                  <option value="General">General</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Subject / Summary</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Living room socket spark" 
                  value={subject} 
                  onChange={e => setSubject(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Priority</label>
                <select 
                  value={priority} 
                  onChange={e => setPriority(e.target.value as any)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Emergency">Emergency</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Detailed Description</label>
                <textarea 
                  rows={3}
                  required
                  placeholder="Describe the issue in detail..." 
                  value={description} 
                  onChange={e => setDescription(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                ></textarea>
              </div>

              <div className="flex justify-end space-x-3 pt-3">
                <button 
                  type="button" 
                  onClick={() => setShowNewModal(false)}
                  className="px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-100 rounded-xl transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-xl shadow-md transition"
                >
                  Submit Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
