import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlertPanel = () => {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'critical',
      title: 'High-Risk Customer Segment Alert',
      message: 'Premium tier customers showing 23% increase in payment delays over last 7 days',
      timestamp: '2 minutes ago',
      action: 'Review Segment',
      dismissed: false
    },
    {
      id: 2,
      type: 'warning',
      title: 'Regional Performance Decline',
      message: 'Meru region collection rate dropped to 65%, below 70% threshold',
      timestamp: '15 minutes ago',
      action: 'View Details',
      dismissed: false
    },
    {
      id: 3,
      type: 'info',
      title: 'System Integration Update',
      message: 'M-Pesa API integration completed successfully. Real-time payment tracking now active',
      timestamp: '1 hour ago',
      action: 'View Status',
      dismissed: false
    },
    {
      id: 4,
      type: 'success',
      title: 'Monthly Target Achieved',
      message: 'Nairobi region exceeded monthly collection target by 12%',
      timestamp: '2 hours ago',
      action: 'View Report',
      dismissed: false
    }
  ]);

  const getAlertIcon = (type) => {
    switch (type) {
      case 'critical': return 'AlertTriangle';
      case 'warning': return 'AlertCircle';
      case 'info': return 'Info';
      case 'success': return 'CheckCircle';
      default: return 'Bell';
    }
  };

  const getAlertColor = (type) => {
    switch (type) {
      case 'critical': return 'text-error border-error/20 bg-error/5';
      case 'warning': return 'text-warning border-warning/20 bg-warning/5';
      case 'info': return 'text-primary border-primary/20 bg-primary/5';
      case 'success': return 'text-success border-success/20 bg-success/5';
      default: return 'text-muted-foreground border-border bg-muted/5';
    }
  };

  const dismissAlert = (id) => {
    setAlerts(alerts?.map(alert => 
      alert.id === id ? { ...alert, dismissed: true } : alert
    ));
  };

  const activeAlerts = alerts?.filter(alert => !alert.dismissed);
  const criticalCount = activeAlerts?.filter(alert => alert.type === 'critical')?.length;
  const warningCount = activeAlerts?.filter(alert => alert.type === 'warning')?.length;

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Icon name="Bell" size={24} className="text-foreground" />
            {(criticalCount > 0 || warningCount > 0) && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full"></div>
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Executive Alerts</h3>
            <p className="text-sm text-muted-foreground">
              {activeAlerts?.length} active alert{activeAlerts?.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {criticalCount > 0 && (
            <div className="flex items-center space-x-1 px-2 py-1 bg-error/10 text-error rounded-full text-xs">
              <Icon name="AlertTriangle" size={12} />
              <span>{criticalCount}</span>
            </div>
          )}
          {warningCount > 0 && (
            <div className="flex items-center space-x-1 px-2 py-1 bg-warning/10 text-warning rounded-full text-xs">
              <Icon name="AlertCircle" size={12} />
              <span>{warningCount}</span>
            </div>
          )}
        </div>
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {activeAlerts?.map((alert) => (
          <div
            key={alert.id}
            className={`p-4 rounded-lg border transition-all ${getAlertColor(alert.type)}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3 flex-1">
                <Icon 
                  name={getAlertIcon(alert.type)} 
                  size={20} 
                  className={alert.type === 'critical' ? 'text-error' : 
                           alert.type === 'warning' ? 'text-warning' :
                           alert.type === 'success' ? 'text-success' : 'text-primary'} 
                />
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-foreground mb-1">
                    {alert.title}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    {alert.message}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {alert.timestamp}
                    </span>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => dismissAlert(alert.id)}
                      >
                        Dismiss
                      </Button>
                      <Button
                        variant="outline"
                        size="xs"
                      >
                        {alert.action}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {activeAlerts?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-3" />
          <h4 className="text-sm font-medium text-foreground mb-1">All Clear</h4>
          <p className="text-sm text-muted-foreground">No active alerts requiring attention</p>
        </div>
      )}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Last updated: Just now</span>
          <Button variant="ghost" size="xs" iconName="RefreshCw" iconPosition="left">
            Refresh
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AlertPanel;