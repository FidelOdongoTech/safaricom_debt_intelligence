import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import CustomerFinancialSummary from './components/CustomerFinancialSummary';
import PaymentPlanBuilder from './components/PaymentPlanBuilder';
import PaymentPlanMonitoring from './components/PaymentPlanMonitoring';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const PaymentPlanManagementInterface = () => {
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [activePlans, setActivePlans] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  const mockNotifications = [
    {
      id: 1,
      type: 'overdue',
      message: "Peter Kiprotich\'s payment is 11 days overdue",
      timestamp: '2025-07-31 14:30',
      priority: 'high'
    },
    {
      id: 2,
      type: 'success',
      message: "Grace Wanjiku completed payment plan successfully",
      timestamp: '2025-07-31 12:15',
      priority: 'low'
    },
    {
      id: 3,
      type: 'warning',
      message: "Mary Njeri\'s plan shows declining adherence score",
      timestamp: '2025-07-31 10:45',
      priority: 'medium'
    }
  ];

  const handleCustomerSelect = (customer) => {
    setSelectedCustomer(customer);
  };

  const handlePlanCreate = (newPlan) => {
    setActivePlans(prev => [...prev, newPlan]);
    
    // Show success notification
    alert(`Payment plan created successfully for ${newPlan?.customerName}. ${
      newPlan?.approvalRequired ? 'Plan requires manager approval.' : 'Plan is now active.'
    }`);
  };

  const handlePlanUpdate = (planId, updates) => {
    setActivePlans(prev => 
      prev?.map(plan => 
        plan?.id === planId ? { ...plan, ...updates } : plan
      )
    );
  };

  const handleBulkAction = (action, selectedPlans) => {
    switch (action) {
      case 'send_reminder':
        alert(`Sending payment reminders to ${selectedPlans?.length} customers`);
        break;
      case 'modify_terms':
        alert(`Opening bulk modification interface for ${selectedPlans?.length} plans`);
        break;
      case 'suspend':
        alert(`Suspending ${selectedPlans?.length} payment plans`);
        break;
      default:
        break;
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'overdue': return 'AlertTriangle';
      case 'success': return 'CheckCircle';
      case 'warning': return 'AlertCircle';
      default: return 'Bell';
    }
  };

  const getNotificationColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-error';
      case 'medium': return 'text-warning';
      case 'low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto p-6 space-y-6">
          {/* Page Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Payment Plan Management</h1>
              <p className="text-muted-foreground">
                Create, modify, and monitor flexible payment arrangements with AI-powered recommendations
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              {/* Notifications */}
              <div className="relative">
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Bell"
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative"
                >
                  {mockNotifications?.filter(n => n?.priority === 'high')?.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-error rounded-full" />
                  )}
                </Button>
                
                {showNotifications && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-lg shadow-medium z-50">
                    <div className="p-4 border-b border-border">
                      <h3 className="font-medium text-foreground">Notifications</h3>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {mockNotifications?.map((notification) => (
                        <div key={notification?.id} className="p-3 border-b border-border last:border-0 hover:bg-muted/30">
                          <div className="flex items-start space-x-3">
                            <Icon 
                              name={getNotificationIcon(notification?.type)} 
                              size={16} 
                              className={getNotificationColor(notification?.priority)}
                            />
                            <div className="flex-1">
                              <p className="text-sm text-foreground">{notification?.message}</p>
                              <p className="text-xs text-muted-foreground mt-1">{notification?.timestamp}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 border-t border-border">
                      <Button variant="ghost" size="sm" className="w-full">
                        View All Notifications
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <Button variant="outline" size="sm" iconName="Download">
                Export Report
              </Button>
              <Button variant="outline" size="sm" iconName="Settings">
                Settings
              </Button>
              <Button variant="default" size="sm" iconName="Plus">
                Quick Plan
              </Button>
            </div>
          </div>

          {/* Integration Status Bar */}
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full" />
                  <span className="text-sm text-foreground">M-Pesa Integration</span>
                  <span className="text-xs text-success">Connected</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full" />
                  <span className="text-sm text-foreground">Banking Systems</span>
                  <span className="text-xs text-success">Synced</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-warning rounded-full" />
                  <span className="text-sm text-foreground">Billing Platform</span>
                  <span className="text-xs text-warning">Partial Sync</span>
                </div>
              </div>
              <div className="text-sm text-muted-foreground">
                Last sync: {new Date()?.toLocaleTimeString()}
              </div>
            </div>
          </div>

          {/* Customer Financial Summary - 25% */}
          <div className="h-[25vh]">
            <CustomerFinancialSummary 
              customer={selectedCustomer}
              onCustomerSelect={handleCustomerSelect}
            />
          </div>

          {/* Payment Plan Configuration - 45% */}
          <div className="h-[45vh] overflow-y-auto">
            <PaymentPlanBuilder
              customer={selectedCustomer}
              onPlanCreate={handlePlanCreate}
              onPlanUpdate={handlePlanUpdate}
            />
          </div>

          {/* Payment Plan Monitoring - 30% */}
          <div className="h-[30vh] overflow-y-auto">
            <PaymentPlanMonitoring
              plans={activePlans}
              onPlanUpdate={handlePlanUpdate}
              onBulkAction={handleBulkAction}
            />
          </div>

          {/* Keyboard Shortcuts Help */}
          <div className="fixed bottom-4 right-4 z-40">
            <Button
              variant="outline"
              size="sm"
              iconName="Keyboard"
              className="bg-card shadow-medium"
              onClick={() => alert('Keyboard Shortcuts:\nTab - Navigate fields\nEnter - Save plan\nCtrl+N - New plan\nCtrl+S - Save draft\nEsc - Cancel')}
            >
              Shortcuts
            </Button>
          </div>
        </div>
      </main>
      {/* Click outside to close notifications */}
      {showNotifications && (
        <div 
          className="fixed inset-0 z-40"
          onClick={() => setShowNotifications(false)}
        />
      )}
    </div>
  );
};

export default PaymentPlanManagementInterface;