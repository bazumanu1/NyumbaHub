import React, { useState } from 'react';
import { Apartment } from '../types';
import { Building2, MapPin, Plus, ShieldCheck, Layers, Users, Home } from 'lucide-react';

interface ApartmentsViewProps {
  apartments: Apartment[];
  onAddApartment: (apt: Apartment) => void;
}

export const ApartmentsView: React.FC<ApartmentsViewProps> = ({ apartments, onAddApartment }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [county, setCounty] = useState('Nairobi');
  const [town, setTown] = useState('');
  const [estate, setEstate] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [description, setDescription] = useState('');
  const [blocksCount, setBlocksCount] = useState(2);
  const [floorsCount, setFloorsCount] = useState(5);
  const [totalHouses, setTotalHouses] = useState(24);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newApt: Apartment = {
      id: `apt-${Date.now()}`,
      name,
      logo: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=150',
      images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800'],
      description,
      location: `${estate}, ${town || county}`,
      county,
      town: town || county,
      estate,
      streetAddress,
      gpsCoordinates: { lat: -1.2921, lng: 36.7845 },
      amenities: ['Borehole', 'Backup Generator', 'CCTV Security', 'Ample Parking', 'Fiber Internet'],
      blocksCount: Number(blocksCount),
      floorsCount: Number(floorsCount),
      status: 'Active',
      totalHouses: Number(totalHouses),
      occupiedHouses: Math.floor(Number(totalHouses) * 0.85)
    };
    onAddApartment(newApt);
    setShowAddModal(false);
    setName('');
    setLocation('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 tracking-tight">Apartments & Estates Directory</h1>
          <p className="text-sm text-stone-500">Manage all your apartment blocks, locations, and amenities across Kenya.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl font-medium text-sm shadow-md transition flex items-center space-x-2 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Apartment</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {apartments.map((apt) => (
          <div key={apt.id} className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden flex flex-col justify-between hover:shadow-md transition">
            <div>
              <div className="relative h-48 w-full bg-stone-100">
                <img src={apt.images[0]} alt={apt.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-stone-800 shadow-sm">
                  {apt.status}
                </div>
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-start justify-between">
                  <h3 className="font-bold text-stone-900 text-lg leading-snug">{apt.name}</h3>
                </div>
                <p className="text-xs text-stone-600 flex items-center">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600 mr-1 shrink-0" />
                  {apt.streetAddress}, {apt.location} ({apt.county})
                </p>
                <p className="text-xs text-stone-500 line-clamp-2">{apt.description}</p>
                
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {apt.amenities.slice(0, 4).map((amenity, i) => (
                    <span key={i} className="text-[10px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded-full font-medium">
                      {amenity}
                    </span>
                  ))}
                  {apt.amenities.length > 4 && (
                    <span className="text-[10px] bg-stone-100 text-stone-500 px-2 py-0.5 rounded-full font-medium">
                      +{apt.amenities.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="px-5 py-3.5 bg-stone-50 border-t border-stone-100 flex items-center justify-between text-xs text-stone-600">
              <div className="flex items-center space-x-1">
                <Layers className="w-3.5 h-3.5 text-stone-400" />
                <span>{apt.blocksCount} Blocks • {apt.floorsCount} Floors</span>
              </div>
              <div className="flex items-center space-x-1 font-semibold text-emerald-700">
                <Home className="w-3.5 h-3.5" />
                <span>{apt.occupiedHouses}/{apt.totalHouses} Occupied</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Apartment Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl animate-in fade-in zoom-in-95">
            <h3 className="text-lg font-bold text-stone-900 mb-4">Register New Apartment Complex</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Apartment Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Lavender Gardens, Kileleshwa" 
                  value={name} 
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">County</label>
                  <select 
                    value={county} 
                    onChange={e => setCounty(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Nairobi">Nairobi</option>
                    <option value="Mombasa">Mombasa</option>
                    <option value="Kisumu">Kisumu</option>
                    <option value="Nakuru">Nakuru</option>
                    <option value="Kiambu">Kiambu</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Estate / Neighborhood</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Kileleshwa" 
                    value={estate} 
                    onChange={e => setEstate(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Street Address</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Ol Donyo Sabuk Rd" 
                  value={streetAddress} 
                  onChange={e => setStreetAddress(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Blocks Count</label>
                  <input 
                    type="number" 
                    min={1}
                    value={blocksCount} 
                    onChange={e => setBlocksCount(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Floors</label>
                  <input 
                    type="number" 
                    min={1}
                    value={floorsCount} 
                    onChange={e => setFloorsCount(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Total Units</label>
                  <input 
                    type="number" 
                    min={1}
                    value={totalHouses} 
                    onChange={e => setTotalHouses(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Description</label>
                <textarea 
                  rows={2}
                  placeholder="Describe building amenities..." 
                  value={description} 
                  onChange={e => setDescription(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                ></textarea>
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
                  Save Apartment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
