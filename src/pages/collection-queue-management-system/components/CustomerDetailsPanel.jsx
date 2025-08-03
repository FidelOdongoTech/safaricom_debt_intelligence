import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CustomerDetailsPanel = ({ selectedCustomer, onClose, onAction }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showActionDialog, setShowActionDialog] = useState(false);
  const [selectedAction, setSelectedAction] = useState(null);

  if (!selectedCustomer) {
    return (
      <div className="w-96 bg-gray-50 border-l border-gray-200 flex items-center justify-center">
        <div className="text-center">
          <Icon name="Users" size={48} className="text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">Select a customer to view details</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'User' },
    { id: 'history', label: 'History', icon: 'Clock' },
    { id: 'communications', label: 'Communications', icon: 'MessageSquare' },
    { id: 'payments', label: 'Payments', icon: 'CreditCard' }
  ];

  const quickActions = [
    { id: 'call', label: 'Call Customer', icon: 'Phone', color: 'bg-blue-600 hover:bg-blue-700' },
    { id: 'sms', label: 'Send SMS', icon: 'MessageSquare', color: 'bg-green-600 hover:bg-green-700' },
    { id: 'email', label: 'Send Email', icon: 'Mail', color: 'bg-purple-600 hover:bg-purple-700' },
    { id: 'payment-plan', label: 'Payment Plan', icon: 'Calendar', color: 'bg-orange-600 hover:bg-orange-700' },
    { id: 'escalate', label: 'Escalate', icon: 'ArrowUp', color: 'bg-red-600 hover:bg-red-700' },
    { id: 'update-status', label: 'Update Status', icon: 'Edit', color: 'bg-gray-600 hover:bg-gray-700' }
  ];

  const communicationHistory = [
    {
      id: 1,
      type: 'call',
      date: '2025-07-30 14:30',
      agent: 'Agent Sarah',
      outcome: 'Customer promised payment by Friday',
      duration: '5 min'
    },
    {
      id: 2,
      type: 'sms',
      date: '2025-07-29 09:15',
      agent: 'System',
      outcome: 'Payment reminder sent',
      status: 'Delivered'
    },
    {
      id: 3,
      type: 'call',
      date: '2025-07-28 16:45',
      agent: 'Agent John',
      outcome: 'No answer - left voicemail',
      duration: '1 min'
    }
  ];

  const paymentHistory = [
    {
      id: 1,
      date: '2025-06-15',
      amount: 15000,
      method: 'M-Pesa',
      status: 'Completed',
      reference: 'MP250615001'
    },
    {
      id: 2,
      date: '2025-05-20',
      amount: 8500,
      method: 'Bank Transfer',
      status: 'Completed',
      reference: 'BT250520002'
    },
    {
      id: 3,
      date: '2025-04-18',
      amount: 12000,
      method: 'M-Pesa',
      status: 'Failed',
      reference: 'MP250418003'
    }
  ];

  const handleAction = (actionId) => {
    setSelectedAction(actionId);
    setShowActionDialog(true);
  };

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Account Information</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Account ID:</span>
            <span className="text-sm font-medium text-gray-900">{selectedCustomer?.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Phone:</span>
            <span className="text-sm font-medium text-gray-900">{selectedCustomer?.phoneNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Service Type:</span>
            <span className="text-sm font-medium text-gray-900">{selectedCustomer?.serviceType}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Location:</span>
            <span className="text-sm font-medium text-gray-900">{selectedCustomer?.location}</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Debt Summary</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Outstanding Balance:</span>
            <span className="text-sm font-bold text-red-600">
              KES {selectedCustomer?.accountBalance?.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Days Overdue:</span>
            <span className="text-sm font-medium text-gray-900">{selectedCustomer?.daysOverdue}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Risk Score:</span>
            <span className={`text-sm font-medium ${
              selectedCustomer?.riskScore >= 90 ? 'text-red-600' :
              selectedCustomer?.riskScore >= 70 ? 'text-orange-600' :
              selectedCustomer?.riskScore >= 40 ? 'text-yellow-600' : 'text-green-600'
            }`}>
              {selectedCustomer?.riskScore}/100
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Payment History:</span>
            <span className="text-sm font-medium text-gray-900">{selectedCustomer?.paymentHistory}</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-3">AI Recommendations</h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <Icon name="Target" size={16} className="text-blue-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">Recommended Action</p>
              <p className="text-sm text-gray-600">{selectedCustomer?.nextAction}</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Icon name="Clock" size={16} className="text-orange-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">Best Contact Time</p>
              <p className="text-sm text-gray-600">2:00 PM - 4:00 PM (Based on response history)</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Icon name="MessageSquare" size={16} className="text-green-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">Preferred Channel</p>
              <p className="text-sm text-gray-600">SMS (85% response rate)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderHistory = () => (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Recent Activity</h3>
        <div className="space-y-3">
          {communicationHistory?.map((item) => (
            <div key={item?.id} className="flex items-start space-x-3 pb-3 border-b border-gray-100 last:border-b-0">
              <Icon
                name={item?.type === 'call' ? 'Phone' : item?.type === 'sms' ? 'MessageSquare' : 'Mail'}
                size={16}
                className="text-gray-500 mt-0.5"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-900">{item?.agent}</p>
                  <p className="text-xs text-gray-500">{item?.date}</p>
                </div>
                <p className="text-sm text-gray-600">{item?.outcome}</p>
                {item?.duration && (
                  <p className="text-xs text-gray-500">Duration: {item?.duration}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCommunications = () => (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Communication Log</h3>
        <div className="space-y-3">
          {communicationHistory?.map((item) => (
            <div key={item?.id} className="border border-gray-200 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Icon
                    name={item?.type === 'call' ? 'Phone' : item?.type === 'sms' ? 'MessageSquare' : 'Mail'}
                    size={16}
                    className="text-blue-600"
                  />
                  <span className="text-sm font-medium text-gray-900 capitalize">{item?.type}</span>
                </div>
                <span className="text-xs text-gray-500">{item?.date}</span>
              </div>
              <p className="text-sm text-gray-600 mb-1">{item?.outcome}</p>
              <p className="text-xs text-gray-500">Agent: {item?.agent}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPayments = () => (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Payment History</h3>
        <div className="space-y-3">
          {paymentHistory?.map((payment) => (
            <div key={payment?.id} className="border border-gray-200 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-900">
                  KES {payment?.amount?.toLocaleString()}
                </span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  payment?.status === 'Completed' ? 'bg-green-100 text-green-800' :
                  payment?.status === 'Failed'? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {payment?.status}
                </span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>{payment?.method}</span>
                <span>{payment?.date}</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Ref: {payment?.reference}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-1/3 bg-gray-50 border-l border-gray-200 flex flex-col h-full">
      <div className="p-4 bg-white border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Customer Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <Icon name="X" size={20} />
          </button>
        </div>
        
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <Icon name="User" size={24} className="text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900">{selectedCustomer?.customerName}</h3>
            <p className="text-sm text-gray-600">{selectedCustomer?.id}</p>
          </div>
        </div>

        <div className="flex space-x-1 mb-4">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-1 px-3 py-2 text-xs font-medium rounded-md transition-colors ${
                activeTab === tab?.id
                  ? 'bg-blue-100 text-blue-700' :'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
              }`}
            >
              <Icon name={tab?.icon} size={14} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'history' && renderHistory()}
        {activeTab === 'communications' && renderCommunications()}
        {activeTab === 'payments' && renderPayments()}
      </div>
      <div className="p-4 bg-white border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-2">
          {quickActions?.map((action) => (
            <button
              key={action?.id}
              onClick={() => handleAction(action?.id)}
              className={`flex items-center space-x-2 px-3 py-2 text-white text-sm rounded-md transition-colors ${action?.color}`}
            >
              <Icon name={action?.icon} size={16} />
              <span>{action?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {showActionDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {quickActions?.find(a => a?.id === selectedAction)?.label}
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              This action will be performed for {selectedCustomer?.customerName}
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowActionDialog(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onAction(selectedAction, selectedCustomer);
                  setShowActionDialog(false);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDetailsPanel;