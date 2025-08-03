import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const QueueDataGrid = ({ selectedAccounts, onAccountSelect, onAccountClick, filter }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'aiPriority', direction: 'desc' });
  const [selectAll, setSelectAll] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const queueData = [
    {
      id: 'ACC001',
      customerName: 'John Kamau Mwangi',
      phoneNumber: '+254712345678',
      accountBalance: 45750,
      currency: 'KES',
      daysOverdue: 23,
      riskScore: 87,
      lastContact: '2025-07-29',
      nextAction: 'Payment Plan Follow-up',
      aiPriority: 95,
      status: 'Active',
      paymentHistory: 'Irregular',
      location: 'Nairobi',
      serviceType: 'Postpaid'
    },
    {
      id: 'ACC002',
      customerName: 'Mary Wanjiku Njeri',
      phoneNumber: '+254723456789',
      accountBalance: 12300,
      currency: 'KES',
      daysOverdue: 45,
      riskScore: 72,
      lastContact: '2025-07-25',
      nextAction: 'SMS Reminder',
      aiPriority: 88,
      status: 'Payment Promised',
      paymentHistory: 'Good',
      location: 'Mombasa',
      serviceType: 'Prepaid'
    },
    {
      id: 'ACC003',
      customerName: 'Peter Ochieng Otieno',
      phoneNumber: '+254734567890',
      accountBalance: 78900,
      currency: 'KES',
      daysOverdue: 67,
      riskScore: 94,
      lastContact: '2025-07-20',
      nextAction: 'Escalation Required',
      aiPriority: 98,
      status: 'Unresponsive',
      paymentHistory: 'Poor',
      location: 'Kisumu',
      serviceType: 'Postpaid'
    },
    {
      id: 'ACC004',
      customerName: 'Grace Akinyi Ouma',
      phoneNumber: '+254745678901',
      accountBalance: 23450,
      currency: 'KES',
      daysOverdue: 12,
      riskScore: 45,
      lastContact: '2025-07-30',
      nextAction: 'Courtesy Call',
      aiPriority: 65,
      status: 'Contacted',
      paymentHistory: 'Excellent',
      location: 'Nakuru',
      serviceType: 'Postpaid'
    },
    {
      id: 'ACC005',
      customerName: 'David Kipchoge Ruto',
      phoneNumber: '+254756789012',
      accountBalance: 56780,
      currency: 'KES',
      daysOverdue: 34,
      riskScore: 81,
      lastContact: '2025-07-28',
      nextAction: 'Payment Plan Setup',
      aiPriority: 92,
      status: 'Negotiating',
      paymentHistory: 'Fair',
      location: 'Eldoret',
      serviceType: 'Postpaid'
    },
    {
      id: 'ACC006',
      customerName: 'Sarah Nyambura Kariuki',
      phoneNumber: '+254767890123',
      accountBalance: 8900,
      currency: 'USD',
      daysOverdue: 89,
      riskScore: 67,
      lastContact: '2025-07-15',
      nextAction: 'Final Notice',
      aiPriority: 75,
      status: 'Defaulted',
      paymentHistory: 'Poor',
      location: 'Thika',
      serviceType: 'Prepaid'
    },
    {
      id: 'ACC007',
      customerName: 'James Mwangi Kiprotich',
      phoneNumber: '+254778901234',
      accountBalance: 1250,
      currency: 'EUR',
      daysOverdue: 15,
      riskScore: 55,
      lastContact: '2025-07-31',
      nextAction: 'Follow-up Call',
      aiPriority: 70,
      status: 'Active',
      paymentHistory: 'Good',
      location: 'Nairobi',
      serviceType: 'International'
    },
    {
      id: 'ACC008',
      customerName: 'Alice Wanjiru Maina',
      phoneNumber: '+254789012345',
      accountBalance: 850,
      currency: 'GBP',
      daysOverdue: 28,
      riskScore: 68,
      lastContact: '2025-07-26',
      nextAction: 'Payment Reminder',
      aiPriority: 78,
      status: 'Contacted',
      paymentHistory: 'Fair',
      location: 'Mombasa',
      serviceType: 'International'
    }
  ];

  const columns = [
    { key: 'select', label: '', width: '50px', sortable: false },
    { key: 'aiPriority', label: 'AI Priority', width: '100px', sortable: true },
    { key: 'customerName', label: 'Customer Name', width: '200px', sortable: true },
    { key: 'phoneNumber', label: 'Phone', width: '130px', sortable: false },
    { key: 'accountBalance', label: 'Balance', width: '120px', sortable: true },
    { key: 'currency', label: 'Currency', width: '80px', sortable: true },
    { key: 'daysOverdue', label: 'Days Overdue', width: '100px', sortable: true },
    { key: 'riskScore', label: 'Risk Score', width: '100px', sortable: true },
    { key: 'lastContact', label: 'Last Contact', width: '110px', sortable: true },
    { key: 'nextAction', label: 'Next Action', width: '150px', sortable: false },
    { key: 'status', label: 'Status', width: '120px', sortable: true }
  ];

  // Filter data based on search term
  const filteredData = queueData.filter(account => 
    account.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    account.phoneNumber.includes(searchTerm) ||
    account.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleSelectAll = () => {
    if (selectAll) {
      onAccountSelect([]);
    } else {
      onAccountSelect(filteredData?.map(account => account?.id));
    }
    setSelectAll(!selectAll);
  };

  const handleAccountSelect = (accountId) => {
    const newSelection = selectedAccounts?.includes(accountId)
      ? selectedAccounts?.filter(id => id !== accountId)
      : [...selectedAccounts, accountId];
    onAccountSelect(newSelection);
  };

  useEffect(() => {
    setSelectAll(selectedAccounts?.length === filteredData?.length && filteredData?.length > 0);
  }, [selectedAccounts, filteredData]);

  const getRiskScoreColor = (score) => {
    if (score >= 90) return 'text-red-600 bg-red-50';
    if (score >= 70) return 'text-orange-600 bg-orange-50';
    if (score >= 40) return 'text-yellow-600 bg-yellow-50';
    return 'text-green-600 bg-green-50';
  };

  const getStatusColor = (status) => {
    const colors = {
      'Active': 'text-blue-600 bg-blue-50',
      'Payment Promised': 'text-green-600 bg-green-50',
      'Unresponsive': 'text-red-600 bg-red-50',
      'Contacted': 'text-purple-600 bg-purple-50',
      'Negotiating': 'text-orange-600 bg-orange-50',
      'Defaulted': 'text-gray-600 bg-gray-50'
    };
    return colors?.[status] || 'text-gray-600 bg-gray-50';
  };

  const getPriorityColor = (priority) => {
    if (priority >= 90) return 'text-red-600 font-bold';
    if (priority >= 70) return 'text-orange-600 font-semibold';
    return 'text-gray-600';
  };

  return (
    <div className="flex-1 bg-white">
      {/* Search Bar */}
      <div className="p-4 border-b border-gray-200">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon name="Search" size={20} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search customers, phone numbers, or account IDs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {columns?.map((column) => (
                <th
                  key={column?.key}
                  className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  style={{ width: column?.width }}
                >
                  {column?.key === 'select' ? (
                    <input
                      type="checkbox"
                      checked={selectAll}
                      onChange={handleSelectAll}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  ) : (
                    <div className="flex items-center space-x-1">
                      <span>{column?.label}</span>
                      {column?.sortable && (
                        <button
                          onClick={() => handleSort(column?.key)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <Icon
                            name={sortConfig?.key === column?.key && sortConfig?.direction === 'desc' ? 'ChevronDown' : 'ChevronUp'}
                            size={14}
                          />
                        </button>
                      )}
                    </div>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredData?.map((account, index) => (
              <tr
                key={account?.id}
                className={`hover:bg-gray-50 cursor-pointer ${
                  selectedAccounts?.includes(account?.id) ? 'bg-blue-50' : ''
                }`}
                onClick={() => onAccountClick(account)}
              >
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedAccounts?.includes(account?.id)}
                    onChange={() => handleAccountSelect(account?.id)}
                    onClick={(e) => e?.stopPropagation()}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </td>
                <td className="px-4 py-3">
                  <span className={`text-sm font-medium ${getPriorityColor(account?.aiPriority)}`}>
                    {account?.aiPriority}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{account?.customerName}</div>
                    <div className="text-xs text-gray-500">{account?.id}</div>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">{account?.phoneNumber}</td>
                <td className="px-4 py-3">
                  <span className="text-sm font-medium text-gray-900">
                    {account?.accountBalance?.toLocaleString()}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm font-medium text-gray-600">
                    {account?.currency}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-sm ${account?.daysOverdue > 60 ? 'text-red-600 font-medium' : 'text-gray-900'}`}>
                    {account?.daysOverdue}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getRiskScoreColor(account?.riskScore)}`}>
                    {account?.riskScore}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  {new Date(account.lastContact)?.toLocaleDateString('en-KE')}
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-gray-900">{account?.nextAction}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(account?.status)}`}>
                    {account?.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Showing {filteredData?.length} of 2,847 accounts
            {selectedAccounts?.length > 0 && (
              <span className="ml-2 text-blue-600">
                ({selectedAccounts?.length} selected)
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800 disabled:opacity-50">
              Previous
            </button>
            <span className="px-3 py-1 text-sm bg-blue-600 text-white rounded">1</span>
            <span className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800 cursor-pointer">2</span>
            <span className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800 cursor-pointer">3</span>
            <button className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QueueDataGrid;

