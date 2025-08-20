'use client';

import React, { useState } from 'react';
import { X, Save } from 'lucide-react';
import { categories } from './ExpiryTracker';

interface AddItemFormProps {
  onAddItem: (name: string, expiryDate: string, category: 'Food' | 'Medicine' | 'Cosmetics') => void;
  onCancel: () => void;
}

const AddItemForm: React.FC<AddItemFormProps> = ({ onAddItem, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    expiryDate: '',
    category: 'Food' as 'Food' | 'Medicine' | 'Cosmetics'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim() && formData.expiryDate) {
      onAddItem(formData.name.trim(), formData.expiryDate, formData.category);
      setFormData({ name: '', expiryDate: '', category: 'Food' });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Get today's date in YYYY-MM-DD format for min date
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 mb-12 border-2 border-indigo-100">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Add New Item</h2>
        <button
          onClick={onCancel}
          className="text-gray-400 hover:text-gray-600 p-2 transition-all duration-300 hover:bg-gray-100 rounded-xl hover:rotate-90"
        >
          <X className="w-7 h-7" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Item Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-3">
              Item Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="e.g., Milk, Aspirin, Face Cream"
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition-all duration-300 text-lg shadow-lg"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label htmlFor="category" className="block text-sm font-bold text-gray-700 mb-3">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition-all duration-300 text-lg shadow-lg"
            >
              {Object.keys(categories).map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Expiry Date */}
        <div>
          <label htmlFor="expiryDate" className="block text-sm font-bold text-gray-700 mb-3">
            Expiry Date *
          </label>
          <input
            type="date"
            id="expiryDate"
            name="expiryDate"
            value={formData.expiryDate}
            onChange={handleInputChange}
            min={getTodayDate()}
            className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition-all duration-300 text-lg shadow-lg"
            required
          />
        </div>

        {/* Form Buttons */}
        <div className="flex gap-6 pt-6">
          <button
            type="submit"
            className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-3 transition-all duration-300 flex-1 justify-center shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
          >
            <Save className="w-6 h-6" />
            Add Item
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-400 hover:bg-gray-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddItemForm;