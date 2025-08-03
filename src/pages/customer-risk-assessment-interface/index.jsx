import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import CustomerSearchPanel from './components/CustomerSearchPanel';
import RiskAssessmentDashboard from './components/RiskAssessmentDashboard';
import ActionRecommendationSidebar from './components/ActionRecommendationSidebar';
import BulkAssessmentModal from './components/BulkAssessmentModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const CustomerRiskAssessmentInterface = () => {
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Mock notifications
  const mockNotifications = [
    {
      id: 1,
      type: 'alert',
      title: 'High Risk Customer Alert',
      message: 'Customer John Kamau Mwangi risk score increased to 92',
      timestamp: new Date(Date.now() - 300000),
      priority: 'high'
    },
    {
      id: 2,
      type: 'success',
      title: 'Payment Received',
      message: 'Mary Wanjiku Njeri made partial payment of KES 3,500',
      timestamp: new Date(Date.now() - 600000),
      priority: 'medium'
    },
    {
      id: 3,
      type: 'info',
      title: 'AI Model Update',
      message: 'Risk assessment model updated with latest data',
      timestamp: new Date(Date.now() - 900000),
      priority: 'low'
    }
  ];

  useEffect(() => {
    setNotifications(mockNotifications);
    
    // Update current time every minute
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e?.ctrlKey) {
        switch (e?.key) {
          case 'n':
            e?.preventDefault();
            // Navigate to next customer
            console.log('Next customer shortcut');
            break;
          case 'p':
            e?.preventDefault();
            // Navigate to previous customer
            console.log('Previous customer shortcut');
            break;
          case 'b':
            e?.preventDefault();
            // Open bulk assessment
            setShowBulkModal(true);
            break;
          default:
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const handleCustomerSelect = (customer) => {
    setSelectedCustomer(customer);
  };

  const handleBulkAssessment = (results) => {
    console.log('Bulk assessment results:', results);
    // Handle bulk assessment results
  };

  const dismissNotification = (notificationId) => {
    setNotifications(prev => prev?.filter(n => n?.id !== notificationId));
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'alert': return 'AlertTriangle';
      case 'success': return 'CheckCircle';
      case 'info': return 'Info';
      default: return 'Bell';
    }
  };

  const getNotificationColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-orange-200 bg-orange-50';
      case 'low': return 'border-blue-200 bg-blue-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        {/* Page Header */}
        <div className="bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Customer Risk Assessment</h1>
              <p className="text-muted-foreground">
                AI-powered customer evaluation and collection strategy recommendations
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-muted-foreground">
                Last updated: {currentTime.toLocaleTimeString()}
              </div>
              <Button
                variant="outline"
                onClick={() => setShowBulkModal(true)}
                iconName="Users"
                iconPosition="left"
              >
                Bulk Assessment
              </Button>
              <Button
                variant="default"
                iconName="Download"
                iconPosition="left"
                onClick={() => console.log('Export report')}
              >
                Export Report
              </Button>
            </div>
          </div>
        </div>

        {/* Notifications Bar */}
        {notifications?.length > 0 && (
          <div className="bg-muted/30 border-b border-border px-6 py-2">
            <div className="flex items-center space-x-4 overflow-x-auto">
              <Icon name="Bell" size={16} className="text-muted-foreground flex-shrink-0" />
              {notifications?.slice(0, 3)?.map((notification) => (
                <div
                  key={notification?.id}
                  className={`flex items-center space-x-2 px-3 py-1 rounded-md border text-sm flex-shrink-0 ${getNotificationColor(notification?.priority)}`}
                >
                  <Icon name={getNotificationIcon(notification?.type)} size={14} />
                  <span className="font-medium">{notification?.title}</span>
                  <button
                    onClick={() => dismissNotification(notification?.id)}
                    className="ml-2 hover:opacity-70"
                  >
                    <Icon name="X" size={12} />
                  </button>
                </div>
              ))}
              {notifications?.length > 3 && (
                <span className="text-sm text-muted-foreground">
                  +{notifications?.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="p-6">
          {/* Top Section - Customer Search (20% height) */}
          <div className="mb-6" style={{ height: '20vh', minHeight: '200px' }}>
            <CustomerSearchPanel
              onCustomerSelect={handleCustomerSelect}
              selectedCustomer={selectedCustomer}
            />
          </div>

          {/* Bottom Section - Dashboard and Sidebar */}
          <div className="flex gap-6" style={{ height: '60vh', minHeight: '600px' }}>
            {/* Center - Risk Assessment Dashboard (60% width) */}
            <div className="flex-1">
              <RiskAssessmentDashboard customer={selectedCustomer} />
            </div>

            {/* Right - Action Recommendations Sidebar (20% width) */}
            <div className="flex-shrink-0">
              <ActionRecommendationSidebar customer={selectedCustomer} />
            </div>
          </div>
        </div>

        {/* Keyboard Shortcuts Help */}
        <div className="fixed bottom-4 right-4 bg-card border border-border rounded-lg p-3 shadow-medium">
          <div className="text-xs text-muted-foreground space-y-1">
            <div className="font-medium mb-2">Keyboard Shortcuts:</div>
            <div>Ctrl + N: Next Customer</div>
            <div>Ctrl + P: Previous Customer</div>
            <div>Ctrl + B: Bulk Assessment</div>
          </div>
        </div>

        {/* Bulk Assessment Modal */}
        <BulkAssessmentModal
          isOpen={showBulkModal}
          onClose={() => setShowBulkModal(false)}
          onAssess={handleBulkAssessment}
        />

        {/* Compliance Footer */}
        <div className="bg-muted/30 border-t border-border px-6 py-3 mt-8">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center space-x-4">
              <span>© {new Date()?.getFullYear()} Safaricom PLC. All rights reserved.</span>
              <span>GDPR Compliant</span>
              <span>Fair Debt Collection Practices</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={12} />
              <span>Secure & Encrypted</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerRiskAssessmentInterface;