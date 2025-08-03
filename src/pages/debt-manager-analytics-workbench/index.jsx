import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import TeamFilterSidebar from './components/TeamFilterSidebar';
import AnalyticsGrid from './components/AnalyticsGrid';
import DetailsDrillDown from './components/DetailsDrillDown';
import FilterBar from './components/FilterBar';
import PredictiveModelingPanel from './components/PredictiveModelingPanel';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const DebtManagerAnalyticsWorkbench = () => {
  const [filters, setFilters] = useState({
    segment: 'all',
    status: 'all',
    agent: 'all',
    riskScore: { min: 0, max: 100 },
    outstandingAmount: { min: 0, max: 100000 },
    dateRange: { start: '', end: '' },
    selectedNode: null
  });

  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showPredictivePanel, setShowPredictivePanel] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [integrationStatus, setIntegrationStatus] = useState({
    crm: 'connected',
    billing: 'connected',
    mpesa: 'warning'
  });

  // Mock real-time notifications
  useEffect(() => {
    const mockNotifications = [
      {
        id: 1,
        type: 'urgent',
        title: 'High Risk Customer Alert',
        message: 'Customer CUST-001 risk score increased to 95',
        timestamp: new Date(Date.now() - 300000),
        action: 'Review Case'
      },
      {
        id: 2,
        type: 'success',
        title: 'Payment Received',
        message: 'KES 15,000 payment from Customer CUST-003',
        timestamp: new Date(Date.now() - 600000),
        action: 'Update Status'
      },
      {
        id: 3,
        type: 'warning',
        title: 'Integration Issue',
        message: 'M-Pesa sync delayed by 15 minutes',
        timestamp: new Date(Date.now() - 900000),
        action: 'Check Status'
      }
    ];

    setNotifications(mockNotifications);

    // Simulate real-time updates
    const interval = setInterval(() => {
      const randomUpdate = Math.random();
      if (randomUpdate > 0.8) {
        const newNotification = {
          id: Date.now(),
          type: 'info',
          title: 'Data Refresh',
          message: 'Customer analytics updated',
          timestamp: new Date(),
          action: 'View Changes'
        };
        setNotifications(prev => [newNotification, ...prev?.slice(0, 4)]);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleRowSelect = (selectedRowIds) => {
    setSelectedRows(selectedRowIds);
  };

  const handleCustomerSelect = (customerId) => {
    // Mock customer selection - in real app would fetch customer details
    setSelectedCustomer({ id: customerId });
  };

  const handleBulkAction = (action) => {
    console.log(`Performing bulk action: ${action} on ${selectedRows?.length} customers`);
    // Mock bulk action implementation
    switch (action) {
      case 'message':
        alert(`Sending messages to ${selectedRows?.length} customers`);
        break;
      case 'assign':
        alert(`Assigning agent to ${selectedRows?.length} customers`);
        break;
      case 'schedule':
        alert(`Scheduling actions for ${selectedRows?.length} customers`);
        break;
      default:
        break;
    }
  };

  const handleSaveView = () => {
    const viewName = prompt('Enter view name:');
    if (viewName) {
      console.log('Saving view:', viewName, filters);
      alert(`View "${viewName}" saved successfully`);
    }
  };

  const handleExport = () => {
    console.log('Exporting data with filters:', filters);
    alert('Export started. You will receive an email when ready.');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'bg-success';
      case 'warning': return 'bg-warning';
      case 'error': return 'bg-error';
      default: return 'bg-muted';
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'urgent': return 'AlertTriangle';
      case 'success': return 'CheckCircle';
      case 'warning': return 'AlertCircle';
      case 'info': return 'Info';
      default: return 'Bell';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'urgent': return 'text-error';
      case 'success': return 'text-success';
      case 'warning': return 'text-warning';
      case 'info': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return timestamp?.toLocaleDateString();
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e?.ctrlKey && e?.key === 'f') {
        e?.preventDefault();
        document.querySelector('input[placeholder*="Search"]')?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Main Content */}
      <div className="pt-16 h-screen flex flex-col">
        {/* Filter Bar */}
        <FilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
          onSaveView={handleSaveView}
          onExport={handleExport}
        />

        {/* Main Layout */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Sidebar - Team Filter */}
          <div className="w-80 flex-shrink-0">
            <TeamFilterSidebar
              onFilterChange={handleFilterChange}
              selectedFilters={filters}
            />
          </div>

          {/* Center Panel - Analytics Grid */}
          <div className="flex-1 min-w-0">
            <AnalyticsGrid
              selectedFilters={filters}
              onRowSelect={handleRowSelect}
              selectedRows={selectedRows}
              onBulkAction={handleBulkAction}
            />
          </div>

          {/* Right Panel - Details Drill Down */}
          <div className="w-96 flex-shrink-0">
            <DetailsDrillDown
              selectedCustomer={selectedCustomer}
              onClose={() => setSelectedCustomer(null)}
            />
          </div>
        </div>

        {/* Real-time Notifications Panel */}
        <div className="fixed top-20 right-4 w-80 z-40">
          {notifications?.length > 0 && (
            <div className="bg-card border border-border rounded-lg shadow-lg max-h-96 overflow-y-auto">
              <div className="p-3 border-b border-border">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-foreground">Live Updates</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setNotifications([])}
                    iconName="X"
                  />
                </div>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications?.map((notification) => (
                  <div key={notification?.id} className="p-3 border-b border-border last:border-b-0 hover:bg-muted/30 transition-quick">
                    <div className="flex items-start space-x-3">
                      <Icon 
                        name={getNotificationIcon(notification?.type)} 
                        size={16} 
                        className={`mt-0.5 ${getNotificationColor(notification?.type)}`}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-sm font-medium text-foreground truncate">
                            {notification?.title}
                          </h4>
                          <span className="text-xs text-muted-foreground">
                            {formatTimeAgo(notification?.timestamp)}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">
                          {notification?.message}
                        </p>
                        <Button variant="ghost" size="sm" className="text-xs h-6 px-2">
                          {notification?.action}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Integration Status Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-2 z-30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-xs text-muted-foreground">System Status:</span>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                  <div className={`w-2 h-2 rounded-full ${getStatusColor(integrationStatus?.crm)}`} />
                  <span className="text-xs text-muted-foreground">CRM</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className={`w-2 h-2 rounded-full ${getStatusColor(integrationStatus?.billing)}`} />
                  <span className="text-xs text-muted-foreground">Billing</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className={`w-2 h-2 rounded-full ${getStatusColor(integrationStatus?.mpesa)}`} />
                  <span className="text-xs text-muted-foreground">M-Pesa</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-xs text-muted-foreground">
                Last updated: {new Date()?.toLocaleTimeString()}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPredictivePanel(!showPredictivePanel)}
                iconName="Brain"
              >
                AI Models
              </Button>
            </div>
          </div>
        </div>

        {/* Predictive Modeling Panel */}
        <PredictiveModelingPanel
          isVisible={showPredictivePanel}
          onToggle={() => setShowPredictivePanel(!showPredictivePanel)}
        />

        {/* Keyboard Shortcuts Help */}
        <div className="fixed bottom-16 left-4 z-30">
          <div className="bg-card border border-border rounded-lg p-3 shadow-lg opacity-80 hover:opacity-100 transition-opacity">
            <h4 className="text-xs font-medium text-foreground mb-2">Keyboard Shortcuts</h4>
            <div className="space-y-1 text-xs text-muted-foreground">
              <div>Ctrl+F - Search customers</div>
              <div>J/K - Navigate rows</div>
              <div>Space - View details</div>
              <div>Esc - Close panels</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DebtManagerAnalyticsWorkbench;