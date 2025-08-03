import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FilterSidebar = ({ activeFilter, onFilterChange, customFilters, onSaveFilter }) => {
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [newFilterName, setNewFilterName] = useState('');

  const presetFilters = [
    { id: 'all', name: 'All Accounts', icon: 'List', count: 2847 },
    { id: 'hot-leads', name: 'Hot Leads', icon: 'Flame', count: 156, color: 'text-red-600' },
    { id: 'payment-plans-due', name: 'Payment Plans Due', icon: 'Calendar', count: 89, color: 'text-orange-600' },
    { id: 'escalation-required', name: 'Escalation Required', icon: 'AlertTriangle', count: 34, color: 'text-red-600' },
    { id: 'high-value', name: 'High Value (>KES 50K)', icon: 'DollarSign', count: 67, color: 'text-green-600' },
    { id: 'recent-contact', name: 'Recent Contact', icon: 'Phone', count: 234 },
    { id: 'no-contact', name: 'No Contact (7+ days)', icon: 'PhoneOff', count: 445, color: 'text-gray-600' },
    { id: 'payment-promised', name: 'Payment Promised', icon: 'Handshake', count: 78, color: 'text-blue-600' }
  ];

  const riskCategories = [
    { id: 'risk-critical', name: 'Critical Risk (90-100)', count: 23, color: 'text-red-600' },
    { id: 'risk-high', name: 'High Risk (70-89)', count: 156, color: 'text-orange-600' },
    { id: 'risk-medium', name: 'Medium Risk (40-69)', count: 567, color: 'text-yellow-600' },
    { id: 'risk-low', name: 'Low Risk (0-39)', count: 234, color: 'text-green-600' }
  ];

  const handleSaveFilter = () => {
    if (newFilterName?.trim()) {
      onSaveFilter(newFilterName?.trim());
      setNewFilterName('');
      setShowSaveDialog(false);
    }
  };

  return (
    <div className="w-80 bg-white border-r border-gray-200 h-full overflow-y-auto">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Queue Filters</h2>
          <button
            onClick={() => setShowSaveDialog(true)}
            className="flex items-center space-x-1 text-sm text-blue-600 hover:text-blue-700"
          >
            <Icon name="Save" size={16} />
            <span>Save</span>
          </button>
        </div>
        
        <div className="relative">
          <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search accounts..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
      <div className="p-4">
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Quick Filters</h3>
          <div className="space-y-1">
            {presetFilters?.map((filter) => (
              <button
                key={filter?.id}
                onClick={() => onFilterChange(filter?.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors ${
                  activeFilter === filter?.id
                    ? 'bg-blue-100 text-blue-700 border border-blue-200' :'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Icon name={filter?.icon} size={16} className={filter?.color || 'text-gray-500'} />
                  <span>{filter?.name}</span>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  activeFilter === filter?.id ? 'bg-blue-200 text-blue-700' : 'bg-gray-100 text-gray-600'
                }`}>
                  {filter?.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Risk Categories</h3>
          <div className="space-y-1">
            {riskCategories?.map((category) => (
              <button
                key={category?.id}
                onClick={() => onFilterChange(category?.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors ${
                  activeFilter === category?.id
                    ? 'bg-blue-100 text-blue-700 border border-blue-200' :'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${category?.color?.replace('text-', 'bg-')}`}></div>
                  <span>{category?.name}</span>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  activeFilter === category?.id ? 'bg-blue-200 text-blue-700' : 'bg-gray-100 text-gray-600'
                }`}>
                  {category?.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {customFilters?.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Saved Filters</h3>
            <div className="space-y-1">
              {customFilters?.map((filter) => (
                <button
                  key={filter?.id}
                  onClick={() => onFilterChange(filter?.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors ${
                    activeFilter === filter?.id
                      ? 'bg-blue-100 text-blue-700 border border-blue-200' :'hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Icon name="Bookmark" size={16} className="text-purple-500" />
                    <span>{filter?.name}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    activeFilter === filter?.id ? 'bg-blue-200 text-blue-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {filter?.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      {showSaveDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Save Current Filter</h3>
            <input
              type="text"
              value={newFilterName}
              onChange={(e) => setNewFilterName(e?.target?.value)}
              placeholder="Enter filter name..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
            />
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowSaveDialog(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveFilter}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Save Filter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterSidebar;