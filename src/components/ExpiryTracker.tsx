'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Calendar, Trash2, Package, Pill, Sparkles, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import AddItemForm from './AddItemForm';
import ItemCard from './ItemCard';
import StatsCard from './StatsCard';

export interface Item {
  id: number;
  name: string;
  expiryDate: string;
  category: 'Food' | 'Medicine' | 'Cosmetics';
  addedDate: string;
}

export const categories = {
  Food: { icon: Package, color: 'bg-green-100 text-green-800' },
  Medicine: { icon: Pill, color: 'bg-blue-100 text-blue-800' },
  Cosmetics: { icon: Sparkles, color: 'bg-purple-100 text-purple-800' }
};

const ExpiryTracker = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);

  // Load items from localStorage on component mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedItems = JSON.parse(localStorage.getItem('expiryItems') || '[]');
      setItems(savedItems);
    }
  }, []);

  // Save items to localStorage whenever items change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('expiryItems', JSON.stringify(items));
    }
  }, [items]);

  const addItem = (name: string, expiryDate: string, category: 'Food' | 'Medicine' | 'Cosmetics') => {
    const item: Item = {
      id: Date.now(),
      name,
      expiryDate,
      category,
      addedDate: new Date().toISOString()
    };
    setItems([...items, item]);
    setShowAddForm(false);
  };

  const deleteItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const getDaysUntilExpiry = (expiryDate: string) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getExpiryStatus = (expiryDate: string) => {
    const daysLeft = getDaysUntilExpiry(expiryDate);
    if (daysLeft < 0) return 'expired';
    if (daysLeft <= 3) return 'critical';
    if (daysLeft <= 10) return 'warning';
    return 'safe';
  };

  // Sort items by expiry date (closest first)
  const sortedItems = [...items].sort((a, b) => {
    return new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime();
  });

  // Calculate stats
  const expiredCount = items.filter(item => getExpiryStatus(item.expiryDate) === 'expired').length;
  const criticalCount = items.filter(item => getExpiryStatus(item.expiryDate) === 'critical').length;
  const warningCount = items.filter(item => getExpiryStatus(item.expiryDate) === 'warning').length;
  const safeCount = items.filter(item => getExpiryStatus(item.expiryDate) === 'safe').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-lg">
              <Calendar className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Expiry Tracker
            </h1>
          </div>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto leading-relaxed">
            Never waste food or forget medicine expiry dates again! Keep track of everything in one beautiful place.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <StatsCard
            title="Expired"
            count={expiredCount}
            icon={AlertTriangle}
            color="bg-red-500 text-white"
            bgColor="bg-gradient-to-br from-red-50 to-red-100 border-red-200 shadow-lg hover:shadow-xl"
          />
          <StatsCard
            title="Critical"
            count={criticalCount}
            icon={Clock}
            color="bg-orange-500 text-white"
            bgColor="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 shadow-lg hover:shadow-xl"
          />
          <StatsCard
            title="Warning"
            count={warningCount}
            icon={AlertTriangle}
            color="bg-yellow-500 text-white"
            bgColor="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200 shadow-lg hover:shadow-xl"
          />
          <StatsCard
            title="Safe"
            count={safeCount}
            icon={CheckCircle}
            color="bg-green-500 text-white"
            bgColor="bg-gradient-to-br from-green-50 to-green-100 border-green-200 shadow-lg hover:shadow-xl"
          />
        </div>

        {/* Add Item Button */}
        <div className="flex justify-center mb-12">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-8 py-4 rounded-2xl font-bold text-lg flex items-center gap-3 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105"
          >
            <Plus className="w-6 h-6" />
            Add New Item
          </button>
        </div>

      {/* Add Item Form */}
      {showAddForm && (
        <AddItemForm
          onAddItem={addItem}
          onCancel={() => setShowAddForm(false)}
        />
      )}

        {/* Items List */}
        <div className="space-y-6">
          {sortedItems.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl shadow-xl border border-gray-100">
              <div className="bg-gradient-to-br from-indigo-100 to-purple-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <Package className="w-12 h-12 text-indigo-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">No items tracked yet</h3>
              <p className="text-gray-500 text-lg mb-8">Add your first item to start tracking expiry dates!</p>
              <div className="flex justify-center">
                <button
                  onClick={() => setShowAddForm(true)}
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Get Started
                </button>
              </div>
            </div>
          ) : (
            <div className="grid gap-6">
              {sortedItems.map((item) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  onDelete={deleteItem}
                  getDaysUntilExpiry={getDaysUntilExpiry}
                  getExpiryStatus={getExpiryStatus}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-gray-500">
          <p className="text-lg">Built with ❤️ using Next.js • Data stored securely in your browser</p>
        </div>
      </div>
    </div>
  );
};

export default ExpiryTracker;