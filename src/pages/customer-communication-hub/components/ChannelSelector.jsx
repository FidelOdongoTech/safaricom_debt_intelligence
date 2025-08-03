import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ChannelSelector = ({ selectedChannels, onChannelToggle, connectionStatus }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const channels = [
    {
      id: 'sms',
      name: 'SMS',
      icon: 'MessageSquare',
      count: 1247,
      status: connectionStatus?.sms || 'connected'
    },
    {
      id: 'email',
      name: 'Email',
      icon: 'Mail',
      count: 892,
      status: connectionStatus?.email || 'connected'
    },
    {
      id: 'call',
      name: 'Voice Call',
      icon: 'Phone',
      count: 456,
      status: connectionStatus?.call || 'connected'
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      icon: 'MessageCircle',
      count: 234,
      status: connectionStatus?.whatsapp || 'warning'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'bg-success';
      case 'warning': return 'bg-warning';
      case 'error': return 'bg-error';
      default: return 'bg-muted';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'connected': return 'Connected';
      case 'warning': return 'Limited';
      case 'error': return 'Offline';
      default: return 'Unknown';
    }
  };

  return (
    <div className="bg-card border-r border-border h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Channels</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="lg:hidden"
          >
            <Icon name={isCollapsed ? "ChevronRight" : "ChevronLeft"} size={16} />
          </Button>
        </div>
      </div>
      {/* Channel List */}
      <div className={`flex-1 overflow-y-auto ${isCollapsed ? 'hidden lg:block' : ''}`}>
        <div className="p-4 space-y-3">
          {channels?.map((channel) => (
            <div
              key={channel?.id}
              className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                selectedChannels?.includes(channel?.id)
                  ? 'border-primary bg-primary/10' :'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
              onClick={() => onChannelToggle(channel?.id)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Icon name={channel?.icon} size={18} className="text-primary" />
                  <span className="font-medium text-foreground">{channel?.name}</span>
                </div>
                <div className={`w-2 h-2 rounded-full ${getStatusColor(channel?.status)}`} />
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{channel?.count?.toLocaleString()} messages</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  channel?.status === 'connected' ?'bg-success/20 text-success' 
                    : channel?.status === 'warning' ?'bg-warning/20 text-warning' :'bg-error/20 text-error'
                }`}>
                  {getStatusText(channel?.status)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="p-4 border-t border-border">
          <h3 className="text-sm font-medium text-foreground mb-3">Quick Actions</h3>
          <div className="space-y-2">
            <Button variant="outline" size="sm" className="w-full justify-start">
              <Icon name="Users" size={16} className="mr-2" />
              Bulk SMS
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start">
              <Icon name="Calendar" size={16} className="mr-2" />
              Schedule Campaign
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start">
              <Icon name="FileText" size={16} className="mr-2" />
              Templates
            </Button>
          </div>
        </div>

        {/* System Status */}
        <div className="p-4 border-t border-border">
          <h3 className="text-sm font-medium text-foreground mb-3">System Status</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">SMS Gateway</span>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-success rounded-full" />
                <span className="text-success">Online</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Email Service</span>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-success rounded-full" />
                <span className="text-success">Online</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Call Center</span>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-warning rounded-full" />
                <span className="text-warning">Limited</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChannelSelector;