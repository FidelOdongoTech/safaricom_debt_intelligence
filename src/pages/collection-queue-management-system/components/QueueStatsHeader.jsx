import React from 'react';
import Icon from '../../../components/AppIcon';

const QueueStatsHeader = ({ stats, agentInfo, onBulkAction }) => {
  const statItems = [
    { label: 'Total Queue', value: stats?.totalQueue, icon: 'Users', color: 'text-blue-600' },
    { label: 'High Priority', value: stats?.highPriority, icon: 'AlertTriangle', color: 'text-red-600' },
    { label: 'Today Assigned', value: stats?.todayAssigned, icon: 'Calendar', color: 'text-green-600' },
    { label: 'Completed', value: stats?.completed, icon: 'CheckCircle', color: 'text-emerald-600' }
  ];

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-6">
          <h1 className="text-2xl font-semibold text-gray-900">Collection Queue</h1>
          <div className="flex items-center space-x-4">
            {statItems?.map((stat, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Icon name={stat?.icon} size={20} className={stat?.color} />
                <div>
                  <div className="text-lg font-semibold text-gray-900">{stat?.value}</div>
                  <div className="text-xs text-gray-500">{stat?.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-lg">
            <Icon name="User" size={16} className="text-gray-600" />
            <span className="text-sm font-medium text-gray-900">{agentInfo?.name}</span>
            <span className="text-xs text-gray-500">({agentInfo?.workload} assigned)</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onBulkAction('assign')}
              className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              <Icon name="UserPlus" size={16} />
              <span className="text-sm">Bulk Assign</span>
            </button>
            
            <button
              onClick={() => onBulkAction('escalate')}
              className="flex items-center space-x-2 px-3 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
            >
              <Icon name="ArrowUp" size={16} />
              <span className="text-sm">Escalate</span>
            </button>
            
            <button
              onClick={() => onBulkAction('export')}
              className="flex items-center space-x-2 px-3 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
            >
              <Icon name="Download" size={16} />
              <span className="text-sm">Export</span>
            </button>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">M-Pesa Connected</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">CRM Synced</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-sm text-gray-600">SMS Gateway</span>
          </div>
        </div>
        
        <div className="text-sm text-gray-500">
          Last updated: {new Date()?.toLocaleTimeString('en-KE', { timeZone: 'Africa/Nairobi' })}
        </div>
      </div>
    </div>
  );
};

export default QueueStatsHeader;