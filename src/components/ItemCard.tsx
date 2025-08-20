'use client';

import React from 'react';
import { Trash2, Calendar } from 'lucide-react';
import { Item, categories } from './ExpiryTracker';

interface ItemCardProps {
  item: Item;
  onDelete: (id: number) => void;
  getDaysUntilExpiry: (expiryDate: string) => number;
  getExpiryStatus: (expiryDate: string) => string;
}

const ItemCard: React.FC<ItemCardProps> = ({ item, onDelete, getDaysUntilExpiry, getExpiryStatus }) => {
  const daysLeft = getDaysUntilExpiry(item.expiryDate);
  const status = getExpiryStatus(item.expiryDate);
  const CategoryIcon = categories[item.category].icon;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'expired':
        return 'bg-gradient-to-r from-red-50 to-red-100 border-red-300 shadow-red-100';
      case 'critical':
        return 'bg-gradient-to-r from-orange-50 to-orange-100 border-orange-300 shadow-orange-100';
      case 'warning':
        return 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-300 shadow-yellow-100';
      default:
        return 'bg-gradient-to-r from-green-50 to-green-100 border-green-300 shadow-green-100';
    }
  };

  const getStatusBadge = (status: string, daysLeft: number) => {
    const baseClasses = "px-4 py-2 rounded-full text-sm font-bold shadow-lg";
    
    switch (status) {
      case 'expired':
        return (
          <span className={`${baseClasses} bg-gradient-to-r from-red-500 to-red-600 text-white`}>
            Expired {Math.abs(daysLeft)} days ago
          </span>
        );
      case 'critical':
        return (
          <span className={`${baseClasses} bg-gradient-to-r from-orange-500 to-orange-600 text-white animate-pulse`}>
            {daysLeft === 0 ? 'Expires today!' : `${daysLeft} days left`}
          </span>
        );
      case 'warning':
        return (
          <span className={`${baseClasses} bg-gradient-to-r from-yellow-500 to-yellow-600 text-white`}>
            {daysLeft} days left
          </span>
        );
      default:
        return (
          <span className={`${baseClasses} bg-gradient-to-r from-green-500 to-green-600 text-white`}>
            {daysLeft} days left
          </span>
        );
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className={`bg-white rounded-2xl shadow-xl border-2 p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${getStatusColor(status)}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-start gap-6">
            {/* Category Icon */}
            <div className={`p-4 rounded-2xl shadow-lg ${categories[item.category].color}`}>
              <CategoryIcon className="w-8 h-8" />
            </div>

            <div className="flex-1">
              {/* Item Name */}
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                {item.name}
              </h3>

              {/* Category */}
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-xl text-sm font-semibold shadow-md ${categories[item.category].color}`}>
                  {item.category}
                </span>
              </div>

              {/* Expiry Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-600">
                  <Calendar className="w-5 h-5" />
                  <span className="font-medium">Expires: {formatDate(item.expiryDate)}</span>
                </div>
                
                {/* Status Badge */}
                {getStatusBadge(status, daysLeft)}
              </div>
            </div>
          </div>
        </div>

        {/* Delete Button */}
        <button
          onClick={() => onDelete(item.id)}
          className="text-gray-400 hover:text-red-500 p-3 transition-all duration-300 hover:bg-red-50 rounded-xl hover:shadow-lg transform hover:scale-110"
          title="Delete item"
        >
          <Trash2 className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default ItemCard;