import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PaymentPlanMonitoring = ({ plans, onPlanUpdate, onBulkAction }) => {
  const [selectedPlans, setSelectedPlans] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');

  const mockPlans = [
    {
      id: "PLAN_001",
      customerId: "CUST001",
      customerName: "John Mwangi",
      totalAmount: 45000,
      paidAmount: 15000,
      remainingAmount: 30000,
      nextDueDate: "2025-08-15",
      nextDueAmount: 7500,
      status: "active",
      adherenceScore: 85,
      installmentsPaid: 2,
      totalInstallments: 6,
      riskLevel: "Low",
      lastPaymentDate: "2025-07-15",
      createdDate: "2025-06-01"
    },
    {
      id: "PLAN_002", 
      customerId: "CUST002",
      customerName: "Grace Wanjiku",
      totalAmount: 28000,
      paidAmount: 28000,
      remainingAmount: 0,
      nextDueDate: null,
      nextDueAmount: 0,
      status: "completed",
      adherenceScore: 100,
      installmentsPaid: 4,
      totalInstallments: 4,
      riskLevel: "Low",
      lastPaymentDate: "2025-07-28",
      createdDate: "2025-04-15"
    },
    {
      id: "PLAN_003",
      customerId: "CUST003", 
      customerName: "Peter Kiprotich",
      totalAmount: 67000,
      paidAmount: 8000,
      remainingAmount: 59000,
      nextDueDate: "2025-08-01",
      nextDueAmount: 5500,
      status: "overdue",
      adherenceScore: 45,
      installmentsPaid: 1,
      totalInstallments: 12,
      riskLevel: "High",
      lastPaymentDate: "2025-06-20",
      createdDate: "2025-05-10"
    },
    {
      id: "PLAN_004",
      customerId: "CUST004",
      customerName: "Mary Njeri",
      totalAmount: 35000,
      paidAmount: 21000,
      remainingAmount: 14000,
      nextDueDate: "2025-08-10",
      nextDueAmount: 7000,
      status: "at_risk",
      adherenceScore: 60,
      installmentsPaid: 3,
      totalInstallments: 5,
      riskLevel: "Medium",
      lastPaymentDate: "2025-07-10",
      createdDate: "2025-05-20"
    }
  ];

  const allPlans = plans || mockPlans;

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success bg-success/10';
      case 'completed': return 'text-primary bg-primary/10';
      case 'overdue': return 'text-error bg-error/10';
      case 'at_risk': return 'text-warning bg-warning/10';
      case 'suspended': return 'text-muted-foreground bg-muted';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'Low': return 'text-success';
      case 'Medium': return 'text-warning';
      case 'High': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getAdherenceColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const filteredPlans = allPlans?.filter(plan => {
    if (filterStatus === 'all') return true;
    return plan?.status === filterStatus;
  });

  const sortedPlans = [...filteredPlans]?.sort((a, b) => {
    switch (sortBy) {
      case 'dueDate':
        if (!a?.nextDueDate) return 1;
        if (!b?.nextDueDate) return -1;
        return new Date(a.nextDueDate) - new Date(b.nextDueDate);
      case 'adherence':
        return b?.adherenceScore - a?.adherenceScore;
      case 'amount':
        return b?.remainingAmount - a?.remainingAmount;
      case 'customer':
        return a?.customerName?.localeCompare(b?.customerName);
      default:
        return 0;
    }
  });

  const handleSelectPlan = (planId) => {
    setSelectedPlans(prev => 
      prev?.includes(planId) 
        ? prev?.filter(id => id !== planId)
        : [...prev, planId]
    );
  };

  const handleSelectAll = () => {
    if (selectedPlans?.length === sortedPlans?.length) {
      setSelectedPlans([]);
    } else {
      setSelectedPlans(sortedPlans?.map(plan => plan?.id));
    }
  };

  const handleBulkAction = (action) => {
    if (selectedPlans?.length === 0) return;
    
    const selectedPlanData = sortedPlans?.filter(plan => selectedPlans?.includes(plan?.id));
    onBulkAction(action, selectedPlanData);
    setSelectedPlans([]);
  };

  const getDaysOverdue = (dueDate) => {
    if (!dueDate) return 0;
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = today - due;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">Payment Plan Monitoring</h2>
        <div className="flex items-center space-x-2">
          <select 
            className="px-3 py-2 border border-border rounded-md text-sm bg-input"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e?.target?.value)}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="overdue">Overdue</option>
            <option value="at_risk">At Risk</option>
            <option value="completed">Completed</option>
            <option value="suspended">Suspended</option>
          </select>
          <select 
            className="px-3 py-2 border border-border rounded-md text-sm bg-input"
            value={sortBy}
            onChange={(e) => setSortBy(e?.target?.value)}
          >
            <option value="dueDate">Due Date</option>
            <option value="adherence">Adherence Score</option>
            <option value="amount">Remaining Amount</option>
            <option value="customer">Customer Name</option>
          </select>
          <Button variant="outline" size="sm" iconName="Filter">
            Advanced Filter
          </Button>
        </div>
      </div>
      {/* Bulk Actions */}
      {selectedPlans?.length > 0 && (
        <div className="mb-4 p-3 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">
              {selectedPlans?.length} plan{selectedPlans?.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={() => handleBulkAction('send_reminder')}>
                Send Reminders
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleBulkAction('modify_terms')}>
                Modify Terms
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleBulkAction('suspend')}>
                Suspend Plans
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setSelectedPlans([])}>
                <Icon name="X" size={16} />
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Plans Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-2">
                <input
                  type="checkbox"
                  checked={selectedPlans?.length === sortedPlans?.length && sortedPlans?.length > 0}
                  onChange={handleSelectAll}
                  className="rounded border-border"
                />
              </th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Customer</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Progress</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Next Due</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Adherence</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedPlans?.map((plan) => (
              <tr key={plan?.id} className="border-b border-border hover:bg-muted/30 transition-quick">
                <td className="py-3 px-2">
                  <input
                    type="checkbox"
                    checked={selectedPlans?.includes(plan?.id)}
                    onChange={() => handleSelectPlan(plan?.id)}
                    className="rounded border-border"
                  />
                </td>
                <td className="py-3 px-4">
                  <div>
                    <p className="font-medium text-foreground">{plan?.customerName}</p>
                    <p className="text-sm text-muted-foreground">{plan?.id}</p>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {plan?.installmentsPaid}/{plan?.totalInstallments} payments
                      </span>
                      <span className="text-foreground">
                        {Math.round((plan?.paidAmount / plan?.totalAmount) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(plan?.paidAmount / plan?.totalAmount) * 100}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Paid: KES {plan?.paidAmount?.toLocaleString()}</span>
                      <span>Remaining: KES {plan?.remainingAmount?.toLocaleString()}</span>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  {plan?.nextDueDate ? (
                    <div>
                      <p className="text-sm font-medium text-foreground">{plan?.nextDueDate}</p>
                      <p className="text-sm text-muted-foreground">KES {plan?.nextDueAmount?.toLocaleString()}</p>
                      {plan?.status === 'overdue' && (
                        <p className="text-xs text-error">
                          {getDaysOverdue(plan?.nextDueDate)} days overdue
                        </p>
                      )}
                    </div>
                  ) : (
                    <span className="text-sm text-muted-foreground">Completed</span>
                  )}
                </td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(plan?.status)}`}>
                    {plan?.status?.replace('_', ' ')?.toUpperCase()}
                  </span>
                  <div className="mt-1">
                    <span className={`text-xs ${getRiskColor(plan?.riskLevel)}`}>
                      {plan?.riskLevel} Risk
                    </span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm font-medium ${getAdherenceColor(plan?.adherenceScore)}`}>
                      {plan?.adherenceScore}%
                    </span>
                    <div className="w-12 bg-muted rounded-full h-1">
                      <div 
                        className={`h-1 rounded-full transition-all duration-300 ${
                          plan?.adherenceScore >= 80 ? 'bg-success' :
                          plan?.adherenceScore >= 60 ? 'bg-warning' : 'bg-error'
                        }`}
                        style={{ width: `${plan?.adherenceScore}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" size="sm" className="p-1">
                      <Icon name="Eye" size={16} />
                    </Button>
                    <Button variant="ghost" size="sm" className="p-1">
                      <Icon name="Edit" size={16} />
                    </Button>
                    <Button variant="ghost" size="sm" className="p-1">
                      <Icon name="MessageSquare" size={16} />
                    </Button>
                    <Button variant="ghost" size="sm" className="p-1">
                      <Icon name="MoreHorizontal" size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-muted/50 p-3 rounded-md">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">Active Plans</p>
          <p className="text-lg font-semibold text-foreground">
            {allPlans?.filter(p => p?.status === 'active')?.length}
          </p>
        </div>
        <div className="bg-muted/50 p-3 rounded-md">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">Overdue Plans</p>
          <p className="text-lg font-semibold text-error">
            {allPlans?.filter(p => p?.status === 'overdue')?.length}
          </p>
        </div>
        <div className="bg-muted/50 p-3 rounded-md">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">Avg Adherence</p>
          <p className="text-lg font-semibold text-foreground">
            {Math.round(allPlans?.reduce((sum, p) => sum + p?.adherenceScore, 0) / allPlans?.length)}%
          </p>
        </div>
        <div className="bg-muted/50 p-3 rounded-md">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">Total Outstanding</p>
          <p className="text-lg font-semibold text-foreground">
            KES {allPlans?.reduce((sum, p) => sum + p?.remainingAmount, 0)?.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentPlanMonitoring;