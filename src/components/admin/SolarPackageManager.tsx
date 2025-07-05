import React, { useState, useEffect } from 'react';
import { API_ENDPOINTS } from '../../config/api';

interface SolarPackage {
  _id: string;
  size: string;
  price: string;
  originalPrice: string;
  savings: string;
  panels: string;
  inverter: string;
  dailyGeneration: string;
  annualGeneration: string;
  payback: string;
  roofSpace: string;
  co2Reduction: string;
  description: string;
  suitableFor: string[];
  included: string[];
  image?: string;
  createdAt?: string;
  updatedAt?: string;
}

const SolarPackageManager: React.FC = () => {
  const [packages, setPackages] = useState<SolarPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingPackage, setEditingPackage] = useState<SolarPackage | null>(null);

  const apiBaseUrl = API_ENDPOINTS.SOLAR_PACKAGES;

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      setLoading(true);
      const response = await fetch(apiBaseUrl);
      if (!response.ok) throw new Error('Failed to fetch packages');
      const data = await response.json();
      setPackages(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (pkg: SolarPackage) => {
    setEditingPackage({ ...pkg });
  };

  const handleCancel = () => {
    setEditingPackage(null);
  };

  const handleSave = async () => {
    if (!editingPackage) return;
    const url = `${apiBaseUrl}/${editingPackage._id}`;
    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingPackage),
      });
      if (!response.ok) throw new Error('Failed to save package');
      fetchPackages();
      handleCancel();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!editingPackage) return;
    const { name, value } = e.target;
    if (name === 'suitableFor') {
        setEditingPackage({ ...editingPackage, [name]: value.split(',').map(s => s.trim()) });
    } else {
        setEditingPackage({ ...editingPackage, [name]: value });
    }
  };

  if (loading) return <div>Loading packages...</div>;
  if (error) return <div className="text-red-500">Error: {error}</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Solar Package Manager</h2>
      {editingPackage ? (
        <div className="bg-white p-4 rounded shadow-md mb-6">
          <h3 className="text-xl font-bold mb-4">Edit Package</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.keys(editingPackage).filter(k => k !== '_id' && k !== '__v' && k !== 'createdAt' && k !== 'updatedAt' && k !== 'benefits').map(key => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 capitalize">{key}</label>
                {key === 'description' ? (
                    <textarea
                    name={key}
                    value={editingPackage[key as keyof SolarPackage] as string}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                ) : (
                <input
                  type="text"
                  name={key}
                  value={Array.isArray(editingPackage[key as keyof SolarPackage]) ? (editingPackage[key as keyof SolarPackage] as string[]).join(', ') : editingPackage[key as keyof SolarPackage] as string}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
                )}
              </div>
            ))}
          </div>
          <div className="mt-4">
            <button onClick={handleSave} className="bg-green-500 text-white px-4 py-2 rounded mr-2">
              Save
            </button>
            <button onClick={handleCancel} className="bg-gray-500 text-white px-4 py-2 rounded">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {packages.map(pkg => (
            <div key={pkg._id} className="bg-white p-4 rounded shadow-md">
              <h3 className="text-xl font-bold">{pkg.size}</h3>
              <p>{pkg.price}</p>
              <div className="mt-4">
                <button onClick={() => handleEdit(pkg)} className="bg-yellow-500 text-white px-3 py-1 rounded">
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SolarPackageManager;
