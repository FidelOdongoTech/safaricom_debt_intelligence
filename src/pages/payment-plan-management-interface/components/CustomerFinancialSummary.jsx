import React from 'react';
import Icon from '../../../components/AppIcon';

const CustomerFinancialSummary = ({ customer, onCustomerSelect }) => {
  const mockCustomers = [
    {
      id: "CUST001",
      name: "John Mwangi",
      phone: "+254712345678",
      outstandingDebt: 45000,
      monthlyIncome: 85000,
      affordabilityScore: 78,
      riskLevel: "Medium",
      lastPayment: "2025-07-15",
      paymentHistory: "Good",
      currentPlan: null,
      creditScore: 650,
      employmentStatus: "Employed",
      dependents: 3
    },
    {
      id: "CUST002", 
      name: "Grace Wanjiku",
      phone: "+254723456789",
      outstandingDebt: 28000,
      monthlyIncome: 120000,
      affordabilityScore: 85,
      riskLevel: "Low",
      lastPayment: "2025-07-28",
      paymentHistory: "Excellent",
      currentPlan: "Active",
      creditScore: 720,
      employmentStatus: "Employed",
      dependents: 2
    },
    {
      id: "CUST003",
      name: "Peter Kiprotich",
      phone: "+254734567890", 
      outstandingDebt: 67000,
      monthlyIncome: 55000,
      affordabilityScore: 45,
      riskLevel: "High",
      lastPayment: "2025-06-20",
      paymentHistory: "Poor",
      currentPlan: null,
      creditScore: 480,
      employmentStatus: "Self-employed",
      dependents: 4
    }
  ];

  const selectedCustomer = customer || mockCustomers?.[0];

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'Low': return 'text-success bg-success/10';
      case 'Medium': return 'text-warning bg-warning/10';
      case 'High': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getAffordabilityColor = (score) => {
    if (score >= 70) return 'text-success';
    if (score >= 50) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">Customer Financial Summary</h2>
        <div className="flex items-center space-x-2">
          <select 
            className="px-3 py-2 border border-border rounded-md text-sm bg-input"
            onChange={(e) => {
              const selected = mockCustomers?.find(c => c?.id === e?.target?.value);
              onCustomerSelect(selected);
            }}
            value={selectedCustomer?.id}
          >
            {mockCustomers?.map(customer => (
              <option key={customer?.id} value={customer?.id}>
                {customer?.name} - {customer?.phone}
              </option>
            ))}
          </select>
          <button className="p-2 hover:bg-muted rounded-md transition-quick">
            <Icon name="Search" size={16} />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Customer Info */}
        <div className="space-y-4 min-w-0">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name="User" size={20} className="text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-medium text-foreground truncate">{selectedCustomer?.name}</h3>
              <p className="text-sm text-muted-foreground truncate">{selectedCustomer?.phone}</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground flex-shrink-0">Customer ID:</span>
              <span className="text-sm font-medium text-foreground ml-2 truncate">{selectedCustomer?.id}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground flex-shrink-0">Employment:</span>
              <span className="text-sm font-medium text-foreground ml-2 truncate">{selectedCustomer?.employmentStatus}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground flex-shrink-0">Dependents:</span>
              <span className="text-sm font-medium text-foreground ml-2">{selectedCustomer?.dependents}</span>
            </div>
          </div>
        </div>

        {/* Financial Metrics */}
        <div className="space-y-4 min-w-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-muted/50 p-3 rounded-md min-w-0">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Outstanding Debt</p>
              <p className="text-lg font-semibold text-error truncate">KES {selectedCustomer?.outstandingDebt?.toLocaleString()}</p>
            </div>
            <div className="bg-muted/50 p-3 rounded-md min-w-0">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Monthly Income</p>
              <p className="text-lg font-semibold text-success truncate">KES {selectedCustomer?.monthlyIncome?.toLocaleString()}</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground flex-shrink-0">Credit Score:</span>
              <span className="text-sm font-medium text-foreground ml-2">{selectedCustomer?.creditScore}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground flex-shrink-0">Last Payment:</span>
              <span className="text-sm font-medium text-foreground ml-2">{selectedCustomer?.lastPayment}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground flex-shrink-0">Payment History:</span>
              <span className="text-sm font-medium text-foreground ml-2">{selectedCustomer?.paymentHistory}</span>
            </div>
          </div>
        </div>

        {/* Risk Assessment */}
        <div className="space-y-4 min-w-0">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground flex-shrink-0">Risk Level:</span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ml-2 ${getRiskColor(selectedCustomer?.riskLevel)}`}>
              {selectedCustomer?.riskLevel}
            </span>
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground flex-shrink-0">Affordability Score:</span>
              <span className={`text-sm font-medium ml-2 ${getAffordabilityColor(selectedCustomer?.affordabilityScore)}`}>
                {selectedCustomer?.affordabilityScore}%
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${
                  selectedCustomer?.affordabilityScore >= 70 ? 'bg-success' :
                  selectedCustomer?.affordabilityScore >= 50 ? 'bg-warning' : 'bg-error'
                }`}
                style={{ width: `${selectedCustomer?.affordabilityScore}%` }}
              />
            </div>
          </div>

          <div className="bg-muted/50 p-3 rounded-md">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="TrendingUp" size={16} className="text-primary flex-shrink-0" />
              <span className="text-sm font-medium text-foreground">AI Recommendation</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed break-words">
              {selectedCustomer?.affordabilityScore >= 70 
                ? "Customer shows strong payment capacity. Recommend standard payment plan."
                : selectedCustomer?.affordabilityScore >= 50
                ? "Moderate payment capacity. Consider extended payment terms." 
                : "Limited payment capacity. Recommend minimum payment plan with close monitoring."
              }
            </p>
          </div>

          {selectedCustomer?.currentPlan && (
            <div className="flex items-center space-x-2 text-sm">
              <Icon name="CheckCircle" size={16} className="text-success flex-shrink-0" />
              <span className="text-success">Active Payment Plan</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerFinancialSummary;