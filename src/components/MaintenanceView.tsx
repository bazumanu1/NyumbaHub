import React, { useState } from 'react';
import { MaintenanceRequest } from '../types';
import { Wrench, Plus, CheckCircle2, Clock, UserCheck } from 'lucide-react';

interface MaintenanceViewProps {
  maintenance: MaintenanceRequest[];
  onAddMaintenance: (req: MaintenanceRequest) => void;
}

export const MaintenanceView: React.FC<MaintenanceViewProps> = ({ maintenance, onAddMaintenance }) => {
  const [showModal, setShowModal] = useState(false);
  const [issue, setIssue] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High' | 'Emergency'>('Medium');
  const [technician, setTechnician] = useState('Plumber John');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq: MaintenanceRequest = {
      id: `mnt-${Date.now()}`,
      tenantId: 'tnt-1',
      tenantName: 'Brian Kiprop',
      apartmentName: 'Savannah Heights Apartments',
      houseNumber: 'A-101',
      issue,
      description,
      priority,
      status: 'Scheduled',
      assignedTechnician: technician,
      scheduledDate: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString().split('T')[0]
    };
    onAddMaintenance(newReq);
    setShowModal(false);
    setIssue('');
    setDescription('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 tracking-tight">Maintenance & Repair Management</h1>
          <p className="text-sm text-stone-500">Schedule technicians, track repairs, and manage before-and-after maintenance logs.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl font-medium text-sm shadow-md transition flex items-center space-x-2 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>New Maintenance Job</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {maintenance.map(m => (
          <div key={m.id} className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs space-y-3">
            <div className="flex items-start justify-between">
              <span className={`text-[10px] px-2.5 py-1 rounded-full font-semibold ${m.priority === 'High' || m.priority === 'Emergency' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}`}>
                {m.priority} Priority
              </span>
              <span className={`text-xs px-2.5 py-1 rounded-lg font-medium ${m.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-indigo-50 text-indigo-700'}`}>
                {m.status}
              </span>
            </div>

            <div>
              <h3 className="font-bold text-stone-900 text-base">{m.issue}</h3>
              <p className="text-xs text-stone-500 mt-1">{m.apartmentName} • Unit {m.houseNumber}</p>
            </div>

            <p className="text-xs text-stone-600 bg-stone-50 p-3 rounded-xl border border-stone-100">{m.description}</p>

            <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
              <span className="flex items-center"><UserCheck className="w-3.5 h-3.5 text-emerald-600 mr-1" /> {m.assignedTechnician || 'Unassigned'}</span>
              <span>{m.scheduledDate || m.createdAt}</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl animate-in fade-in zoom-in-95">
            <h3 className="text-lg font-bold text-stone-900 mb-4">Schedule Maintenance Job</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Issue Title</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Corridor lighting repair" 
                  value={issue} 
                  onChange={e => setIssue(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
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
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Technician</label>
                  <select 
                    value={technician} 
                    onChange={e => setTechnician(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Plumber John">Plumber John</option>
                    <option value="Electrician Sam">Electrician Sam</option>
                    <option value="Caretaker Peter">Caretaker Peter</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Description</label>
                <textarea 
                  rows={3}
                  required
                  placeholder="Provide repair instructions..." 
                  value={description} 
                  onChange={e => setDescription(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                ></textarea>
              </div>

              <div className="flex justify-end space-x-3 pt-3">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-100 rounded-xl transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-xl shadow-md transition"
                >
                  Schedule Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
