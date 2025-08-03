import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const DetailsDrillDown = ({ selectedCustomer, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!selectedCustomer) {
    return (
      <div className="h-full bg-card border-l border-border flex items-center justify-center">
        <div className="text-center">
          <Icon name="MousePointer" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">Select a Customer</h3>
          <p className="text-sm text-muted-foreground">
            Click on any customer row to view detailed analytics and insights
          </p>
        </div>
      </div>
    );
  }

  const customerDetails = {
    id: 'CUST-001',
    name: 'John Kamau',
    phone: '+254712345678',
    email: 'john.kamau@email.com',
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
    status: 'Active Collection',
    accountAge: 24,
    totalServices: 3,
    averageMonthlyUsage: 2850,
    creditLimit: 25000,
    employmentStatus: 'Employed',
    location: 'Nairobi, Kenya'
  };

  const paymentHistory = [
    { month: 'Jan', amount: 2500, status: 'On Time' },
    { month: 'Feb', amount: 2800, status: 'On Time' },
    { month: 'Mar', amount: 2200, status: 'Late' },
    { month: 'Apr', amount: 0, status: 'Missed' },
    { month: 'May', amount: 1500, status: 'Partial' },
    { month: 'Jun', amount: 2000, status: 'Partial' },
    { month: 'Jul', amount: 0, status: 'Missed' }
  ];

  const riskTrend = [
    { month: 'Jan', risk: 45 },
    { month: 'Feb', risk: 52 },
    { month: 'Mar', risk: 68 },
    { month: 'Apr', risk: 78 },
    { month: 'May', risk: 85 },
    { month: 'Jun', risk: 89 },
    { month: 'Jul', risk: 92 }
  ];

  const communicationLog = [
    {
      id: 1,
      date: '2025-07-30',
      time: '14:30',
      type: 'Phone Call',
      agent: 'Mary Wanjiku',
      outcome: 'Promised payment by Friday',
      notes: 'Customer acknowledged debt, requested payment plan options'
    },
    {
      id: 2,
      date: '2025-07-28',
      time: '09:15',
      type: 'SMS',
      agent: 'System',
      outcome: 'Delivered',
      notes: 'Payment reminder sent - no response'
    },
    {
      id: 3,
      date: '2025-07-25',
      time: '16:45',
      type: 'Email',
      agent: 'System',
      outcome: 'Opened',
      notes: 'Payment notice sent - opened but no action taken'
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'BarChart3' },
    { id: 'behavior', label: 'Behavior', icon: 'TrendingUp' },
    { id: 'communication', label: 'Communication', icon: 'MessageSquare' },
    { id: 'actions', label: 'Actions', icon: 'Zap' }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0
    })?.format(amount);
  };

  const getRiskColor = (score) => {
    if (score >= 90) return 'text-error';
    if (score >= 70) return 'text-warning';
    return 'text-success';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'On Time': return 'text-success';
      case 'Late': return 'text-warning';
      case 'Partial': return 'text-secondary';
      case 'Missed': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="h-full bg-card border-l border-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground">{customerDetails?.name}</h2>
            <p className="text-sm text-muted-foreground">{customerDetails?.id}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} iconName="X" />
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-error/10 p-3 rounded-md">
            <div className="text-xs text-muted-foreground">Risk Score</div>
            <div className={`text-lg font-semibold ${getRiskColor(customerDetails?.riskScore)}`}>
              {customerDetails?.riskScore}
            </div>
          </div>
          <div className="bg-primary/10 p-3 rounded-md">
            <div className="text-xs text-muted-foreground">Outstanding</div>
            <div className="text-lg font-semibold text-primary">
              {formatCurrency(customerDetails?.outstandingAmount)}
            </div>
          </div>
        </div>
      </div>
      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium border-b-2 transition-quick ${
                activeTab === tab?.id
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Customer Info */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Customer Information</h3>
              <div className="grid grid-cols-1 gap-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="text-foreground">{customerDetails?.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="text-foreground">{customerDetails?.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Segment:</span>
                  <span className="text-foreground">{customerDetails?.segment}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Location:</span>
                  <span className="text-foreground">{customerDetails?.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Account Age:</span>
                  <span className="text-foreground">{customerDetails?.accountAge} months</span>
                </div>
              </div>
            </div>

            {/* Risk Trend */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Risk Score Trend</h3>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={riskTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Area 
                      type="monotone" 
                      dataKey="risk" 
                      stroke="var(--color-error)" 
                      fill="var(--color-error)" 
                      fillOpacity={0.1}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* AI Insights */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">AI Insights</h3>
              <div className="bg-primary/10 p-4 rounded-md">
                <div className="flex items-start space-x-3">
                  <Icon name="Brain" size={20} className="text-primary mt-0.5" />
                  <div>
                    <p className="text-sm text-foreground mb-2">
                      <strong>Recommendation:</strong> {customerDetails?.aiRecommendation}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Based on payment history and communication patterns, this customer responds well to direct phone contact and structured payment plans.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'behavior' && (
          <div className="space-y-6">
            {/* Payment History Chart */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Payment History</h3>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={paymentHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip formatter={(value) => formatCurrency(value)} />
                    <Bar dataKey="amount" fill="var(--color-primary)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Payment Pattern Analysis */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Payment Patterns</h3>
              <div className="space-y-3">
                {paymentHistory?.map((payment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-md">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-medium text-foreground">{payment?.month}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        payment?.status === 'On Time' ? 'bg-success/10 text-success' :
                        payment?.status === 'Late' ? 'bg-warning/10 text-warning' :
                        payment?.status === 'Partial'? 'bg-secondary/10 text-secondary' : 'bg-error/10 text-error'
                      }`}>
                        {payment?.status}
                      </span>
                    </div>
                    <span className={`text-sm font-medium ${getStatusColor(payment?.status)}`}>
                      {payment?.amount > 0 ? formatCurrency(payment?.amount) : 'No Payment'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'communication' && (
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-foreground">Communication History</h3>
            <div className="space-y-3">
              {communicationLog?.map((log) => (
                <div key={log?.id} className="border border-border rounded-md p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Icon 
                        name={log?.type === 'Phone Call' ? 'Phone' : log?.type === 'SMS' ? 'MessageSquare' : 'Mail'} 
                        size={16} 
                        className="text-primary"
                      />
                      <span className="text-sm font-medium text-foreground">{log?.type}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {log?.date} at {log?.time}
                    </span>
                  </div>
                  <div className="text-sm text-foreground mb-1">
                    <strong>Agent:</strong> {log?.agent}
                  </div>
                  <div className="text-sm text-foreground mb-2">
                    <strong>Outcome:</strong> {log?.outcome}
                  </div>
                  <p className="text-sm text-muted-foreground">{log?.notes}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'actions' && (
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-foreground">Recommended Actions</h3>
            
            <div className="space-y-3">
              <div className="border border-border rounded-md p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <Icon name="Phone" size={20} className="text-primary" />
                  <div>
                    <h4 className="text-sm font-medium text-foreground">Schedule Phone Call</h4>
                    <p className="text-xs text-muted-foreground">High priority - Customer responds well to direct contact</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  Schedule Call
                </Button>
              </div>

              <div className="border border-border rounded-md p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <Icon name="CreditCard" size={20} className="text-secondary" />
                  <div>
                    <h4 className="text-sm font-medium text-foreground">Create Payment Plan</h4>
                    <p className="text-xs text-muted-foreground">Offer structured payment options</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  Create Plan
                </Button>
              </div>

              <div className="border border-border rounded-md p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <Icon name="MessageSquare" size={20} className="text-warning" />
                  <div>
                    <h4 className="text-sm font-medium text-foreground">Send Follow-up SMS</h4>
                    <p className="text-xs text-muted-foreground">Automated reminder with payment options</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  Send SMS
                </Button>
              </div>

              <div className="border border-border rounded-md p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <Icon name="AlertTriangle" size={20} className="text-error" />
                  <div>
                    <h4 className="text-sm font-medium text-foreground">Escalate Case</h4>
                    <p className="text-xs text-muted-foreground">Move to senior collection specialist</p>
                  </div>
                </div>
                <Button variant="destructive" size="sm" className="w-full">
                  Escalate
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailsDrillDown;