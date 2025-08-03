import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AnalyticsGrid = ({ selectedFilters, onRowSelect, selectedRows, onBulkAction }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'riskScore', direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [selectAll, setSelectAll] = useState(false);
  const rowsPerPage = 20;

  const customerData = [
    {
      id: 'CUST-001',
      name: 'John Kamau',
      phone: '+254712345678',
      segment: 'High Value',
      riskScore: 92,
      outstandingAmount: 15750,
      daysPastDue: 45,
      lastPayment: '2025-06-15',
      collectionEffectiveness: 78,
      aiRecommendation: 'Immediate Call + Payment Plan',
      assignedAgent: 'Mary Wanjiku',
      communicationPreference: 'Phone',
      paymentProbability: 65,
      totalDebt: 15750,
      status: 'Active Collection'
    },
    {
      id: 'CUST-002',
      name: 'Sarah Njeri',
      phone: '+254723456789',
      segment: 'Standard',
      riskScore: 76,
      outstandingAmount: 8900,
      daysPastDue: 23,
      lastPayment: '2025-07-08',
      collectionEffectiveness: 85,
      aiRecommendation: 'SMS Reminder + Email',
      assignedAgent: 'John Mwangi',
      communicationPreference: 'SMS',
      paymentProbability: 82,
      totalDebt: 8900,
      status: 'Early Stage'
    },
    {
      id: 'CUST-003',
      name: 'Peter Ochieng',
      phone: '+254734567890',
      segment: 'Premium',
      riskScore: 88,
      outstandingAmount: 25600,
      daysPastDue: 67,
      lastPayment: '2025-05-25',
      collectionEffectiveness: 62,
      aiRecommendation: 'Field Visit + Negotiation',
      assignedAgent: 'Grace Akinyi',
      communicationPreference: 'In-Person',
      paymentProbability: 45,
      totalDebt: 25600,
      status: 'Escalated'
    },
    {
      id: 'CUST-004',
      name: 'Mary Wanjiru',
      phone: '+254745678901',
      segment: 'Standard',
      riskScore: 54,
      outstandingAmount: 4200,
      daysPastDue: 12,
      lastPayment: '2025-07-19',
      collectionEffectiveness: 91,
      aiRecommendation: 'Automated SMS',
      assignedAgent: 'James Kiprotich',
      communicationPreference: 'SMS',
      paymentProbability: 89,
      totalDebt: 4200,
      status: 'Monitoring'
    },
    {
      id: 'CUST-005',
      name: 'David Mutua',
      phone: '+254756789012',
      segment: 'High Value',
      riskScore: 95,
      outstandingAmount: 32100,
      daysPastDue: 89,
      lastPayment: '2025-05-03',
      collectionEffectiveness: 43,
      aiRecommendation: 'Legal Action Review',
      assignedAgent: 'Hassan Ali',
      communicationPreference: 'Email',
      paymentProbability: 28,
      totalDebt: 32100,
      status: 'Critical'
    }
  ];

  const columns = [
    { key: 'select', label: '', width: '40px', sortable: false },
    { key: 'id', label: 'Customer ID', width: '100px', sortable: true },
    { key: 'name', label: 'Name', width: '140px', sortable: true },
    { key: 'segment', label: 'Segment', width: '100px', sortable: true },
    { key: 'riskScore', label: 'Risk Score', width: '90px', sortable: true },
    { key: 'outstandingAmount', label: 'Outstanding', width: '110px', sortable: true },
    { key: 'daysPastDue', label: 'Days Past Due', width: '100px', sortable: true },
    { key: 'collectionEffectiveness', label: 'Effectiveness', width: '100px', sortable: true },
    { key: 'paymentProbability', label: 'Pay Prob.', width: '90px', sortable: true },
    { key: 'aiRecommendation', label: 'AI Recommendation', width: '180px', sortable: false },
    { key: 'assignedAgent', label: 'Agent', width: '120px', sortable: true },
    { key: 'status', label: 'Status', width: '100px', sortable: true }
  ];

  const sortedData = useMemo(() => {
    if (!sortConfig?.key) return customerData;
    
    return [...customerData]?.sort((a, b) => {
      const aValue = a?.[sortConfig?.key];
      const bValue = b?.[sortConfig?.key];
      
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig?.direction === 'asc' ? aValue - bValue : bValue - aValue;
      }
      
      const aString = String(aValue)?.toLowerCase();
      const bString = String(bValue)?.toLowerCase();
      
      if (sortConfig?.direction === 'asc') {
        return aString?.localeCompare(bString);
      }
      return bString?.localeCompare(aString);
    });
  }, [sortConfig]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return sortedData?.slice(startIndex, startIndex + rowsPerPage);
  }, [sortedData, currentPage]);

  const totalPages = Math.ceil(sortedData?.length / rowsPerPage);

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev?.key === key && prev?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleSelectAll = () => {
    if (selectAll) {
      onRowSelect([]);
    } else {
      onRowSelect(paginatedData?.map(row => row?.id));
    }
    setSelectAll(!selectAll);
  };

  const handleRowSelect = (customerId) => {
    const newSelection = selectedRows?.includes(customerId)
      ? selectedRows?.filter(id => id !== customerId)
      : [...selectedRows, customerId];
    onRowSelect(newSelection);
  };

  const getRiskScoreColor = (score) => {
    if (score >= 90) return 'text-error';
    if (score >= 70) return 'text-warning';
    return 'text-success';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Critical': return 'bg-error/10 text-error';
      case 'Escalated': return 'bg-warning/10 text-warning';
      case 'Active Collection': return 'bg-primary/10 text-primary';
      case 'Early Stage': return 'bg-secondary/10 text-secondary';
      case 'Monitoring': return 'bg-success/10 text-success';
      default: return 'bg-muted/10 text-muted-foreground';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0
    })?.format(amount);
  };

  return (
    <div className="h-full bg-card flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Customer Analytics</h2>
            <p className="text-sm text-muted-foreground">
              {sortedData?.length} customers • {selectedRows?.length} selected
            </p>
          </div>
          
          {selectedRows?.length > 0 && (
            <div className="flex items-center space-x-2">
              <Button 
                variant="outline" 
                size="sm" 
                iconName="MessageSquare"
                onClick={() => onBulkAction('message')}
              >
                Send Message
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                iconName="UserCheck"
                onClick={() => onBulkAction('assign')}
              >
                Assign Agent
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                iconName="Calendar"
                onClick={() => onBulkAction('schedule')}
              >
                Schedule Action
              </Button>
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-error/10 p-3 rounded-md">
            <div className="text-xs text-muted-foreground">High Risk</div>
            <div className="text-lg font-semibold text-error">
              {sortedData?.filter(c => c?.riskScore >= 90)?.length}
            </div>
          </div>
          <div className="bg-warning/10 p-3 rounded-md">
            <div className="text-xs text-muted-foreground">Medium Risk</div>
            <div className="text-lg font-semibold text-warning">
              {sortedData?.filter(c => c?.riskScore >= 70 && c?.riskScore < 90)?.length}
            </div>
          </div>
          <div className="bg-success/10 p-3 rounded-md">
            <div className="text-xs text-muted-foreground">Low Risk</div>
            <div className="text-lg font-semibold text-success">
              {sortedData?.filter(c => c?.riskScore < 70)?.length}
            </div>
          </div>
          <div className="bg-primary/10 p-3 rounded-md">
            <div className="text-xs text-muted-foreground">Total Outstanding</div>
            <div className="text-lg font-semibold text-primary">
              {formatCurrency(sortedData?.reduce((sum, c) => sum + c?.outstandingAmount, 0))}
            </div>
          </div>
        </div>
      </div>
      {/* Data Grid */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full overflow-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-muted/50 border-b border-border">
              <tr>
                {columns?.map((column) => (
                  <th
                    key={column?.key}
                    className="text-left p-3 text-xs font-medium text-muted-foreground uppercase tracking-wide"
                    style={{ width: column?.width }}
                  >
                    {column?.key === 'select' ? (
                      <input
                        type="checkbox"
                        checked={selectAll}
                        onChange={handleSelectAll}
                        className="rounded border-border"
                      />
                    ) : (
                      <div 
                        className={`flex items-center space-x-1 ${column?.sortable ? 'cursor-pointer hover:text-foreground' : ''}`}
                        onClick={() => column?.sortable && handleSort(column?.key)}
                      >
                        <span>{column?.label}</span>
                        {column?.sortable && (
                          <Icon 
                            name={
                              sortConfig?.key === column?.key 
                                ? (sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown')
                                : 'ChevronsUpDown'
                            } 
                            size={12} 
                          />
                        )}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedData?.map((customer, index) => (
                <tr 
                  key={customer?.id}
                  className={`border-b border-border hover:bg-muted/30 transition-quick ${
                    selectedRows?.includes(customer?.id) ? 'bg-primary/5' : ''
                  }`}
                >
                  <td className="p-3">
                    <input
                      type="checkbox"
                      checked={selectedRows?.includes(customer?.id)}
                      onChange={() => handleRowSelect(customer?.id)}
                      className="rounded border-border"
                    />
                  </td>
                  <td className="p-3 text-sm font-mono text-foreground">{customer?.id}</td>
                  <td className="p-3 text-sm font-medium text-foreground">{customer?.name}</td>
                  <td className="p-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary">
                      {customer?.segment}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className={`text-sm font-semibold ${getRiskScoreColor(customer?.riskScore)}`}>
                      {customer?.riskScore}
                    </span>
                  </td>
                  <td className="p-3 text-sm font-medium text-foreground">
                    {formatCurrency(customer?.outstandingAmount)}
                  </td>
                  <td className="p-3 text-sm text-foreground">{customer?.daysPastDue}</td>
                  <td className="p-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-12 bg-muted rounded-full h-2">
                        <div 
                          className="h-2 bg-primary rounded-full transition-all duration-300"
                          style={{ width: `${customer?.collectionEffectiveness}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {customer?.collectionEffectiveness}%
                      </span>
                    </div>
                  </td>
                  <td className="p-3">
                    <span className={`text-sm font-medium ${
                      customer?.paymentProbability >= 80 ? 'text-success' :
                      customer?.paymentProbability >= 60 ? 'text-warning' : 'text-error'
                    }`}>
                      {customer?.paymentProbability}%
                    </span>
                  </td>
                  <td className="p-3 text-sm text-foreground">{customer?.aiRecommendation}</td>
                  <td className="p-3 text-sm text-foreground">{customer?.assignedAgent}</td>
                  <td className="p-3">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(customer?.status)}`}>
                      {customer?.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Pagination */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing {((currentPage - 1) * rowsPerPage) + 1} to {Math.min(currentPage * rowsPerPage, sortedData?.length)} of {sortedData?.length} customers
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
              iconName="ChevronLeft"
            >
              Previous
            </Button>
            
            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const page = i + 1;
                return (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </Button>
                );
              })}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
              iconName="ChevronRight"
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsGrid;