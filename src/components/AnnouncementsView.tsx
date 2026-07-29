import React, { useState } from 'react';
import { Announcement } from '../types';
import { Megaphone, Plus, Calendar, User } from 'lucide-react';

interface AnnouncementsViewProps {
  announcements: Announcement[];
  onAddAnnouncement: (ann: Announcement) => void;
}

export const AnnouncementsView: React.FC<AnnouncementsViewProps> = ({ announcements, onAddAnnouncement }) => {
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Water Notice' | 'Power Outage' | 'Security' | 'Rent Reminder' | 'General'>('General');
  const [content, setContent] = useState('');
  const [priority, setPriority] = useState<'Normal' | 'Important' | 'Urgent'>('Important');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newAnn: Announcement = {
      id: `ann-${Date.now()}`,
      title,
      category,
      content,
      apartmentName: 'All Apartments',
      date: new Date().toISOString().split('T')[0],
      author: 'Property Management',
      priority
    };
    onAddAnnouncement(newAnn);
    setShowModal(false);
    setTitle('');
    setContent('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 tracking-tight">Management Announcements</h1>
          <p className="text-sm text-stone-500">Broadcast water notices, power outages, and rent reminders directly to tenant dashboards.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl font-medium text-sm shadow-md transition flex items-center space-x-2 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Publish Announcement</span>
        </button>
      </div>

      <div className="space-y-4">
        {announcements.map(a => (
          <div key={a.id} className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-xs bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-semibold">{a.category}</span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${a.priority === 'Urgent' ? 'bg-red-100 text-red-800' : 'bg-stone-100 text-stone-700'}`}>
                  {a.priority}
                </span>
              </div>
              <span className="text-xs text-stone-400 flex items-center"><Calendar className="w-3.5 h-3.5 mr-1" /> {a.date}</span>
            </div>
            <h3 className="text-lg font-bold text-stone-900">{a.title}</h3>
            <p className="text-sm text-stone-600 leading-relaxed">{a.content}</p>
            <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
              <span className="flex items-center"><User className="w-3.5 h-3.5 mr-1 text-emerald-600" /> {a.author}</span>
              <span>Target: {a.apartmentName}</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl animate-in fade-in zoom-in-95">
            <h3 className="text-lg font-bold text-stone-900 mb-4">Publish New Announcement</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Category</label>
                <select 
                  value={category} 
                  onChange={e => setCategory(e.target.value as any)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Water Notice">Water Notice</option>
                  <option value="Power Outage">Power Outage</option>
                  <option value="Security">Security</option>
                  <option value="Rent Reminder">Rent Reminder</option>
                  <option value="General">General</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Title</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Generator Servicing Notice" 
                  value={title} 
                  onChange={e => setTitle(e.target.value)}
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
                  <option value="Normal">Normal</option>
                  <option value="Important">Important</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Message Content</label>
                <textarea 
                  rows={4}
                  required
                  placeholder="Write notice details..." 
                  value={content} 
                  onChange={e => setContent(e.target.value)}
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
                  Publish Announcement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
