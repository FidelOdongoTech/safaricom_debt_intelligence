import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const CampaignManager = ({ onCreateCampaign }) => {
  const [campaigns, setCampaigns] = useState([
    {
      id: 'CAMP001',
      name: 'July Payment Reminders',
      type: 'sms',
      status: 'active',
      recipients: 1247,
      sent: 1247,
      delivered: 1189,
      opened: 456,
      responded: 89,
      created: new Date('2025-07-25T09:00:00'),
      scheduled: new Date('2025-07-31T10:00:00'),
      createdBy: 'John Agent'
    },
    {
      id: 'CAMP002',
      name: 'High Value Customer Outreach',
      type: 'email',
      status: 'completed',
      recipients: 234,
      sent: 234,
      delivered: 228,
      opened: 156,
      responded: 34,
      created: new Date('2025-07-28T14:30:00'),
      scheduled: new Date('2025-07-30T08:00:00'),
      createdBy: 'Mary Manager'
    },
    {
      id: 'CAMP003',
      name: 'WhatsApp Payment Plans',
      type: 'whatsapp',
      status: 'scheduled',
      recipients: 567,
      sent: 0,
      delivered: 0,
      opened: 0,
      responded: 0,
      created: new Date('2025-07-31T16:00:00'),
      scheduled: new Date('2025-08-01T09:00:00'),
      createdBy: 'Peter Agent'
    }
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newCampaign, setNewCampaign] = useState({
    name: '',
    type: 'sms',
    segment: '',
    template: '',
    scheduledDate: '',
    scheduledTime: ''
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-success/20 text-success';
      case 'completed': return 'bg-primary/20 text-primary';
      case 'scheduled': return 'bg-warning/20 text-warning';
      case 'paused': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getChannelIcon = (type) => {
    switch (type) {
      case 'sms': return 'MessageSquare';
      case 'email': return 'Mail';
      case 'whatsapp': return 'MessageCircle';
      default: return 'MessageSquare';
    }
  };

  const calculateEngagementRate = (campaign) => {
    if (campaign?.sent === 0) return 0;
    return Math.round((campaign?.responded / campaign?.sent) * 100);
  };

  const calculateDeliveryRate = (campaign) => {
    if (campaign?.sent === 0) return 0;
    return Math.round((campaign?.delivered / campaign?.sent) * 100);
  };

  const handleCreateCampaign = () => {
    const campaign = {
      id: `CAMP${String(campaigns?.length + 1)?.padStart(3, '0')}`,
      ...newCampaign,
      status: 'scheduled',
      recipients: 0,
      sent: 0,
      delivered: 0,
      opened: 0,
      responded: 0,
      created: new Date(),
      scheduled: new Date(`${newCampaign.scheduledDate}T${newCampaign.scheduledTime}`),
      createdBy: 'Current User'
    };

    setCampaigns([...campaigns, campaign]);
    onCreateCampaign(campaign);
    setShowCreateModal(false);
    setNewCampaign({
      name: '',
      type: 'sms',
      segment: '',
      template: '',
      scheduledDate: '',
      scheduledTime: ''
    });
  };

  const campaignTypeOptions = [
    { value: 'sms', label: 'SMS Campaign' },
    { value: 'email', label: 'Email Campaign' },
    { value: 'whatsapp', label: 'WhatsApp Campaign' }
  ];

  const segmentOptions = [
    { value: 'high_risk', label: 'High Risk Customers' },
    { value: 'overdue_30', label: '30+ Days Overdue' },
    { value: 'payment_plan', label: 'Payment Plan Customers' },
    { value: 'first_reminder', label: 'First Reminder Due' },
    { value: 'high_value', label: 'High Value Customers' }
  ];

  const templateOptions = [
    { value: 'payment_reminder', label: 'Payment Reminder' },
    { value: 'final_notice', label: 'Final Notice' },
    { value: 'payment_plan_offer', label: 'Payment Plan Offer' },
    { value: 'service_restoration', label: 'Service Restoration' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Campaign Manager</h2>
          <p className="text-muted-foreground">Create and manage communication campaigns</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Icon name="Plus" size={16} className="mr-2" />
          New Campaign
        </Button>
      </div>
      {/* Campaign Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Active Campaigns</p>
              <p className="text-2xl font-bold text-foreground">
                {campaigns?.filter(c => c?.status === 'active')?.length}
              </p>
            </div>
            <div className="p-2 bg-success/20 rounded-lg">
              <Icon name="Play" size={20} className="text-success" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Sent</p>
              <p className="text-2xl font-bold text-foreground">
                {campaigns?.reduce((sum, c) => sum + c?.sent, 0)?.toLocaleString()}
              </p>
            </div>
            <div className="p-2 bg-primary/20 rounded-lg">
              <Icon name="Send" size={20} className="text-primary" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Delivery Rate</p>
              <p className="text-2xl font-bold text-foreground">
                {Math.round((campaigns?.reduce((sum, c) => sum + c?.delivered, 0) / campaigns?.reduce((sum, c) => sum + c?.sent, 0)) * 100) || 0}%
              </p>
            </div>
            <div className="p-2 bg-warning/20 rounded-lg">
              <Icon name="Target" size={20} className="text-warning" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Response Rate</p>
              <p className="text-2xl font-bold text-foreground">
                {Math.round((campaigns?.reduce((sum, c) => sum + c?.responded, 0) / campaigns?.reduce((sum, c) => sum + c?.sent, 0)) * 100) || 0}%
              </p>
            </div>
            <div className="p-2 bg-accent/20 rounded-lg">
              <Icon name="MessageCircle" size={20} className="text-accent" />
            </div>
          </div>
        </div>
      </div>
      {/* Campaign List */}
      <div className="bg-card border border-border rounded-lg">
        <div className="p-4 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Recent Campaigns</h3>
        </div>
        <div className="divide-y divide-border">
          {campaigns?.map((campaign) => (
            <div key={campaign?.id} className="p-4 hover:bg-muted/50 transition-colors duration-200">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-muted rounded-lg">
                    <Icon name={getChannelIcon(campaign?.type)} size={16} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{campaign?.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      Created by {campaign?.createdBy} • {campaign?.created?.toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(campaign?.status)}`}>
                    {campaign?.status}
                  </span>
                  <Button variant="ghost" size="sm">
                    <Icon name="MoreHorizontal" size={16} />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Recipients</p>
                  <p className="font-medium text-foreground">{campaign?.recipients?.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Sent</p>
                  <p className="font-medium text-foreground">{campaign?.sent?.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Delivered</p>
                  <p className="font-medium text-foreground">
                    {campaign?.delivered?.toLocaleString()} ({calculateDeliveryRate(campaign)}%)
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Responses</p>
                  <p className="font-medium text-foreground">
                    {campaign?.responded?.toLocaleString()} ({calculateEngagementRate(campaign)}%)
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Scheduled</p>
                  <p className="font-medium text-foreground">
                    {campaign?.scheduled?.toLocaleDateString()} {campaign?.scheduled?.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Create Campaign Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-lg w-full max-w-md mx-4">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">Create New Campaign</h3>
                <Button variant="ghost" size="sm" onClick={() => setShowCreateModal(false)}>
                  <Icon name="X" size={16} />
                </Button>
              </div>
            </div>
            
            <div className="p-4 space-y-4">
              <Input
                label="Campaign Name"
                type="text"
                placeholder="Enter campaign name"
                value={newCampaign?.name}
                onChange={(e) => setNewCampaign({...newCampaign, name: e?.target?.value})}
              />
              
              <Select
                label="Campaign Type"
                options={campaignTypeOptions}
                value={newCampaign?.type}
                onChange={(value) => setNewCampaign({...newCampaign, type: value})}
              />
              
              <Select
                label="Customer Segment"
                options={segmentOptions}
                value={newCampaign?.segment}
                onChange={(value) => setNewCampaign({...newCampaign, segment: value})}
                placeholder="Select target segment"
              />
              
              <Select
                label="Message Template"
                options={templateOptions}
                value={newCampaign?.template}
                onChange={(value) => setNewCampaign({...newCampaign, template: value})}
                placeholder="Choose template"
              />
              
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Schedule Date"
                  type="date"
                  value={newCampaign?.scheduledDate}
                  onChange={(e) => setNewCampaign({...newCampaign, scheduledDate: e?.target?.value})}
                  min={new Date()?.toISOString()?.split('T')?.[0]}
                />
                <Input
                  label="Schedule Time"
                  type="time"
                  value={newCampaign?.scheduledTime}
                  onChange={(e) => setNewCampaign({...newCampaign, scheduledTime: e?.target?.value})}
                />
              </div>
            </div>
            
            <div className="p-4 border-t border-border flex space-x-3">
              <Button variant="outline" onClick={() => setShowCreateModal(false)} className="flex-1">
                Cancel
              </Button>
              <Button 
                onClick={handleCreateCampaign}
                disabled={!newCampaign?.name || !newCampaign?.segment || !newCampaign?.scheduledDate}
                className="flex-1"
              >
                Create Campaign
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CampaignManager;