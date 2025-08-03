import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const RiskAssessmentDashboard = ({ customer }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('6m');

  if (!customer) {
    return (
      <div className="bg-card border border-border rounded-lg p-8 shadow-soft">
        <div className="text-center">
          <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No Customer Selected</h3>
          <p className="text-muted-foreground">Search and select a customer to view their risk assessment dashboard.</p>
        </div>
      </div>
    );
  }

  const paymentHistoryData = [
    { month: 'Aug 2024', amount: 5200, status: 'paid' },
    { month: 'Sep 2024', amount: 0, status: 'missed' },
    { month: 'Oct 2024', amount: 2600, status: 'partial' },
    { month: 'Nov 2024', amount: 5200, status: 'paid' },
    { month: 'Dec 2024', amount: 0, status: 'missed' },
    { month: 'Jan 2025', amount: 0, status: 'missed' }
  ];

  const riskFactorsData = [
    { name: 'Payment History', value: 35, color: '#ef4444' },
    { name: 'Account Age', value: 20, color: '#f59e0b' },
    { name: 'Usage Patterns', value: 15, color: '#10b981' },
    { name: 'Demographics', value: 20, color: '#3b82f6' },
    { name: 'External Factors', value: 10, color: '#8b5cf6' }
  ];

  const communicationData = [
    { date: '2025-01-30', type: 'SMS', status: 'delivered', response: false },
    { date: '2025-01-28', type: 'Call', status: 'answered', response: true },
    { date: '2025-01-25', type: 'Email', status: 'opened', response: false },
    { date: '2025-01-22', type: 'SMS', status: 'delivered', response: false },
    { date: '2025-01-20', type: 'Call', status: 'no_answer', response: false }
  ];

  const serviceUsageData = [
    { service: 'Voice', usage: 85, trend: 'up' },
    { service: 'Data', usage: 65, trend: 'down' },
    { service: 'SMS', usage: 45, trend: 'stable' },
    { service: 'M-Pesa', usage: 90, trend: 'up' }
  ];

  const getRiskColor = (score) => {
    if (score >= 80) return 'text-red-600 bg-red-50 border-red-200';
    if (score >= 60) return 'text-orange-600 bg-orange-50 border-orange-200';
    if (score >= 40) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-green-600 bg-green-50 border-green-200';
  };

  const getRiskLevel = (score) => {
    if (score >= 80) return 'Critical';
    if (score >= 60) return 'High';
    if (score >= 40) return 'Medium';
    return 'Low';
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'BarChart3' },
    { id: 'payment', label: 'Payment History', icon: 'CreditCard' },
    { id: 'communication', label: 'Communication', icon: 'MessageSquare' },
    { id: 'usage', label: 'Service Usage', icon: 'Activity' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Icon name="User" size={24} className="text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">{customer?.name}</h2>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span>{customer?.phone}</span>
                <span>{customer?.accountNumber}</span>
                <span>ID: {customer?.nationalId}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className={`px-4 py-2 rounded-lg border ${getRiskColor(customer?.riskScore)}`}>
              <div className="text-center">
                <div className="text-2xl font-bold">{customer?.riskScore}</div>
                <div className="text-xs font-medium">{getRiskLevel(customer?.riskScore)} Risk</div>
              </div>
            </div>
            <Button variant="outline" iconName="RefreshCw" iconPosition="left">
              Refresh
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Outstanding Amount</p>
                <p className="text-lg font-semibold text-foreground">KES {customer?.outstandingAmount?.toLocaleString()}</p>
              </div>
              <Icon name="DollarSign" size={20} className="text-red-500" />
            </div>
          </div>
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Days Overdue</p>
                <p className="text-lg font-semibold text-foreground">45</p>
              </div>
              <Icon name="Calendar" size={20} className="text-orange-500" />
            </div>
          </div>
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Payment Success Rate</p>
                <p className="text-lg font-semibold text-foreground">65%</p>
              </div>
              <Icon name="TrendingUp" size={20} className="text-green-500" />
            </div>
          </div>
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Contact Success Rate</p>
                <p className="text-lg font-semibold text-foreground">40%</p>
              </div>
              <Icon name="Phone" size={20} className="text-blue-500" />
            </div>
          </div>
        </div>
      </div>
      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex space-x-8 px-6">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 py-4 border-b-2 transition-quick ${
                activeTab === tab?.id
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span className="font-medium">{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Risk Score Breakdown */}
              <div className="bg-muted/30 rounded-lg p-4">
                <h3 className="text-lg font-medium text-foreground mb-4">Risk Score Breakdown</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={riskFactorsData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {riskFactorsData?.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry?.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {riskFactorsData?.map((factor, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: factor?.color }} />
                      <span className="text-sm text-muted-foreground">{factor?.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Trend */}
              <div className="bg-muted/30 rounded-lg p-4">
                <h3 className="text-lg font-medium text-foreground mb-4">Payment Trend (6 Months)</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={paymentHistoryData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Area type="monotone" dataKey="amount" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* AI Insights */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Icon name="Brain" size={20} className="text-blue-600 mt-1" />
                <div>
                  <h4 className="font-medium text-blue-900 mb-2">AI Risk Assessment Insights</h4>
                  <ul className="space-y-1 text-sm text-blue-800">
                    <li>• Customer shows declining payment behavior over the last 3 months</li>
                    <li>• High M-Pesa usage indicates financial activity but poor debt servicing</li>
                    <li>• Previous successful contact on weekday mornings (9-11 AM)</li>
                    <li>• Responds better to SMS than phone calls based on historical data</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'payment' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-foreground">Payment History Timeline</h3>
              <div className="flex space-x-2">
                {['3m', '6m', '1y', '2y']?.map((range) => (
                  <Button
                    key={range}
                    variant={timeRange === range ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setTimeRange(range)}
                  >
                    {range}
                  </Button>
                ))}
              </div>
            </div>

            <div className="bg-muted/30 rounded-lg p-4">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={paymentHistoryData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="amount" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Payment Details</h4>
              {paymentHistoryData?.map((payment, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      payment?.status === 'paid' ? 'bg-green-500' :
                      payment?.status === 'partial' ? 'bg-yellow-500' : 'bg-red-500'
                    }`} />
                    <span className="font-medium text-foreground">{payment?.month}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-foreground">
                      {payment?.amount > 0 ? `KES ${payment?.amount?.toLocaleString()}` : 'No Payment'}
                    </div>
                    <div className="text-sm text-muted-foreground capitalize">{payment?.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'communication' && (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-foreground">Communication History</h3>
            
            <div className="space-y-3">
              {communicationData?.map((comm, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      comm?.type === 'Call' ? 'bg-blue-100 text-blue-600' :
                      comm?.type === 'SMS' ? 'bg-green-100 text-green-600' : 'bg-purple-100 text-purple-600'
                    }`}>
                      <Icon name={comm?.type === 'Call' ? 'Phone' : comm?.type === 'SMS' ? 'MessageSquare' : 'Mail'} size={16} />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{comm?.type}</div>
                      <div className="text-sm text-muted-foreground">{comm?.date}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-medium ${
                      comm?.status === 'answered' || comm?.status === 'delivered' || comm?.status === 'opened' ?'text-green-600' : 'text-red-600'
                    }`}>
                      {comm?.status?.replace('_', ' ')?.toUpperCase()}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {comm?.response ? 'Responded' : 'No Response'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'usage' && (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-foreground">Service Usage Patterns</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {serviceUsageData?.map((service, index) => (
                <div key={index} className="bg-muted/30 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-medium text-foreground">{service?.service}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-muted-foreground">{service?.usage}%</span>
                      <Icon 
                        name={service?.trend === 'up' ? 'TrendingUp' : service?.trend === 'down' ? 'TrendingDown' : 'Minus'} 
                        size={16} 
                        className={
                          service?.trend === 'up' ? 'text-green-500' :
                          service?.trend === 'down' ? 'text-red-500' : 'text-gray-500'
                        }
                      />
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300" 
                      style={{ width: `${service?.usage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Icon name="AlertTriangle" size={20} className="text-yellow-600 mt-1" />
                <div>
                  <h4 className="font-medium text-yellow-900 mb-2">Usage Pattern Analysis</h4>
                  <ul className="space-y-1 text-sm text-yellow-800">
                    <li>• High M-Pesa usage suggests active financial transactions</li>
                    <li>• Declining data usage may indicate financial constraints</li>
                    <li>• Voice usage remains stable, indicating continued communication needs</li>
                    <li>• Overall usage pattern suggests selective service prioritization</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RiskAssessmentDashboard;