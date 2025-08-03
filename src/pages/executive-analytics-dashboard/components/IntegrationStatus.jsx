import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const IntegrationStatus = () => {
  const [integrations, setIntegrations] = useState([
    {
      id: 'mpesa',
      name: 'M-Pesa',
      status: 'connected',
      lastSync: '2 minutes ago',
      description: 'Real-time payment processing',
      uptime: '99.8%'
    },
    {
      id: 'crm',
      name: 'CRM System',
      status: 'connected',
      lastSync: '5 minutes ago',
      description: 'Customer data synchronization',
      uptime: '99.9%'
    },
    {
      id: 'billing',
      name: 'Billing System',
      status: 'warning',
      lastSync: '15 minutes ago',
      description: 'Invoice and payment data',
      uptime: '98.2%'
    },
    {
      id: 'sms',
      name: 'SMS Gateway',
      status: 'connected',
      lastSync: '1 minute ago',
      description: 'Customer communication',
      uptime: '99.5%'
    }
  ]);

  const [isRefreshing, setIsRefreshing] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      case 'disconnected': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'error': return 'XCircle';
      case 'disconnected': return 'Circle';
      default: return 'Circle';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'connected': return 'Connected';
      case 'warning': return 'Warning';
      case 'error': return 'Error';
      case 'disconnected': return 'Disconnected';
      default: return 'Unknown';
    }
  };

  const refreshStatus = async () => {
    setIsRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setIntegrations(prev => prev?.map(integration => ({
        ...integration,
        lastSync: 'Just now'
      })));
      setIsRefreshing(false);
    }, 1000);
  };

  const overallHealth = () => {
    const connected = integrations?.filter(i => i?.status === 'connected')?.length;
    const total = integrations?.length;
    return Math.round((connected / total) * 100);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">System Integration Status</h3>
          <p className="text-sm text-muted-foreground">
            Overall health: {overallHealth()}%
          </p>
        </div>
        <button
          onClick={refreshStatus}
          disabled={isRefreshing}
          className="p-2 hover:bg-muted rounded-lg transition-colors"
        >
          <Icon 
            name="RefreshCw" 
            size={20} 
            className={`text-muted-foreground ${isRefreshing ? 'animate-spin' : ''}`} 
          />
        </button>
      </div>
      <div className="space-y-4">
        {integrations?.map((integration) => (
          <div
            key={integration?.id}
            className="flex items-center justify-between p-4 bg-muted/30 rounded-lg"
          >
            <div className="flex items-center space-x-4">
              <div className={`p-2 rounded-lg ${
                integration?.status === 'connected' ? 'bg-success/10' :
                integration?.status === 'warning' ? 'bg-warning/10' :
                integration?.status === 'error' ? 'bg-error/10' : 'bg-muted'
              }`}>
                <Icon 
                  name={getStatusIcon(integration?.status)} 
                  size={20} 
                  className={getStatusColor(integration?.status)} 
                />
              </div>
              <div>
                <h4 className="text-sm font-medium text-foreground">
                  {integration?.name}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {integration?.description}
                </p>
              </div>
            </div>
            
            <div className="text-right">
              <div className={`text-sm font-medium ${getStatusColor(integration?.status)}`}>
                {getStatusText(integration?.status)}
              </div>
              <div className="text-xs text-muted-foreground">
                Last sync: {integration?.lastSync}
              </div>
              <div className="text-xs text-muted-foreground">
                Uptime: {integration?.uptime}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-success">
              {integrations?.filter(i => i?.status === 'connected')?.length}
            </div>
            <div className="text-xs text-muted-foreground">Connected</div>
          </div>
          <div>
            <div className="text-lg font-bold text-warning">
              {integrations?.filter(i => i?.status === 'warning')?.length}
            </div>
            <div className="text-xs text-muted-foreground">Warnings</div>
          </div>
          <div>
            <div className="text-lg font-bold text-error">
              {integrations?.filter(i => i?.status === 'error')?.length}
            </div>
            <div className="text-xs text-muted-foreground">Errors</div>
          </div>
          <div>
            <div className="text-lg font-bold text-foreground">
              {overallHealth()}%
            </div>
            <div className="text-xs text-muted-foreground">Health Score</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntegrationStatus;