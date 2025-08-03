import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const CommunicationTimeline = ({ selectedChannels, onMessageSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const communications = [
    {
      id: 1,
      customerId: 'CUST001',
      customerName: 'John Kamau',
      customerPhone: '+254712345678',
      channel: 'sms',
      type: 'outbound',
      content: 'Dear John, your payment of KES 2,500 is overdue. Please settle by 31st July to avoid service interruption.',
      timestamp: new Date('2025-07-31T14:30:00'),
      status: 'delivered',
      response: null,
      campaignId: 'CAMP001',
      agentId: 'AGT001'
    },
    {
      id: 2,
      customerId: 'CUST001',
      customerName: 'John Kamau',
      customerPhone: '+254712345678',
      channel: 'sms',
      type: 'inbound',
      content: 'I will pay tomorrow morning. Please dont disconnect.',
      timestamp: new Date('2025-07-31T15:45:00'),
      status: 'received',
      response: null,
      campaignId: null,
      agentId: null
    },
    {
      id: 3,
      customerId: 'CUST002',
      customerName: 'Mary Wanjiku',
      customerPhone: '+254723456789',
      channel: 'email',
      type: 'outbound',
      content: `Dear Mary,\n\nWe notice your account has an outstanding balance of KES 4,200. To avoid any service disruption, please make payment by 2nd August 2025.\n\nPayment options:\n- M-Pesa: Pay Bill 300300\n- Bank Transfer: Account 1234567890\n\nThank you for your prompt attention.`,
      timestamp: new Date('2025-07-31T10:15:00'),
      status: 'opened',
      response: null,
      campaignId: 'CAMP002',
      agentId: 'AGT002'
    },
    {
      id: 4,
      customerId: 'CUST003',
      customerName: 'Peter Ochieng',
      customerPhone: '+254734567890',
      channel: 'call',
      type: 'outbound',
      content: 'Call duration: 3m 45s. Discussed payment plan options. Customer agreed to pay KES 1,000 weekly starting Monday.',
      timestamp: new Date('2025-07-31T11:20:00'),
      status: 'completed',
      response: 'Payment plan agreed',
      campaignId: null,
      agentId: 'AGT001'
    },
    {
      id: 5,
      customerId: 'CUST004',
      customerName: 'Grace Akinyi',
      customerPhone: '+254745678901',
      channel: 'whatsapp',
      type: 'outbound',
      content: 'Hi Grace! Your Safaricom bill of KES 1,800 is due today. Pay via M-Pesa *144# or visit our website. Need help? Reply to this message.',
      timestamp: new Date('2025-07-31T09:30:00'),
      status: 'read',
      response: null,
      campaignId: 'CAMP003',
      agentId: 'AGT003'
    },
    {
      id: 6,
      customerId: 'CUST005',
      customerName: 'David Mwangi',
      customerPhone: '+254756789012',
      channel: 'sms',
      type: 'outbound',
      content: 'REMINDER: KES 3,100 payment overdue. Pay now to avoid disconnection. M-Pesa: 300300, Account: Your phone number.',
      timestamp: new Date('2025-07-30T16:45:00'),
      status: 'failed',
      response: null,
      campaignId: 'CAMP001',
      agentId: 'AGT002'
    }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'opened', label: 'Opened' },
    { value: 'read', label: 'Read' },
    { value: 'failed', label: 'Failed' },
    { value: 'pending', label: 'Pending' }
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'customer', label: 'Customer Name' },
    { value: 'channel', label: 'Channel' }
  ];

  const filteredCommunications = useMemo(() => {
    let filtered = communications?.filter(comm => {
      const matchesChannel = selectedChannels?.length === 0 || selectedChannels?.includes(comm?.channel);
      const matchesSearch = searchTerm === '' || 
        comm?.customerName?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        comm?.content?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        comm?.customerPhone?.includes(searchTerm);
      const matchesStatus = filterStatus === 'all' || comm?.status === filterStatus;
      
      return matchesChannel && matchesSearch && matchesStatus;
    });

    // Sort
    filtered?.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.timestamp) - new Date(a.timestamp);
        case 'oldest':
          return new Date(a.timestamp) - new Date(b.timestamp);
        case 'customer':
          return a?.customerName?.localeCompare(b?.customerName);
        case 'channel':
          return a?.channel?.localeCompare(b?.channel);
        default:
          return 0;
      }
    });

    return filtered;
  }, [communications, selectedChannels, searchTerm, filterStatus, sortBy]);

  const getChannelIcon = (channel) => {
    switch (channel) {
      case 'sms': return 'MessageSquare';
      case 'email': return 'Mail';
      case 'call': return 'Phone';
      case 'whatsapp': return 'MessageCircle';
      default: return 'MessageSquare';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'text-success';
      case 'opened': return 'text-primary';
      case 'read': return 'text-primary';
      case 'failed': return 'text-error';
      case 'pending': return 'text-warning';
      case 'completed': return 'text-success';
      case 'received': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      delivered: 'bg-success/20 text-success',
      opened: 'bg-primary/20 text-primary',
      read: 'bg-primary/20 text-primary',
      failed: 'bg-error/20 text-error',
      pending: 'bg-warning/20 text-warning',
      completed: 'bg-success/20 text-success',
      received: 'bg-success/20 text-success'
    };
    
    return colors?.[status] || 'bg-muted text-muted-foreground';
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return timestamp?.toLocaleDateString();
  };

  return (
    <div className="bg-card h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Communication Timeline</h2>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Icon name="Download" size={16} className="mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Icon name="RefreshCw" size={16} />
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Input
            type="search"
            placeholder="Search customers, messages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="w-full"
          />
          <Select
            options={statusOptions}
            value={filterStatus}
            onChange={setFilterStatus}
            placeholder="Filter by status"
          />
          <Select
            options={sortOptions}
            value={sortBy}
            onChange={setSortBy}
            placeholder="Sort by"
          />
        </div>
      </div>
      {/* Timeline */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-4">
          {filteredCommunications?.length === 0 ? (
            <div className="text-center py-12">
              <Icon name="MessageSquare" size={48} className="mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No communications found</h3>
              <p className="text-muted-foreground">Try adjusting your filters or search terms</p>
            </div>
          ) : (
            filteredCommunications?.map((comm) => (
              <div
                key={comm?.id}
                className="border border-border rounded-lg p-4 hover:border-primary/50 cursor-pointer transition-all duration-200"
                onClick={() => onMessageSelect(comm)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${
                      comm?.type === 'inbound' ? 'bg-primary/20' : 'bg-muted'
                    }`}>
                      <Icon 
                        name={getChannelIcon(comm?.channel)} 
                        size={16} 
                        className={comm?.type === 'inbound' ? 'text-primary' : 'text-muted-foreground'}
                      />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{comm?.customerName}</h4>
                      <p className="text-sm text-muted-foreground">{comm?.customerPhone}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(comm?.status)}`}>
                      {comm?.status}
                    </span>
                    <p className="text-xs text-muted-foreground mt-1">{formatTimestamp(comm?.timestamp)}</p>
                  </div>
                </div>

                <div className="mb-3">
                  <p className="text-sm text-foreground line-clamp-2">
                    {comm?.content?.length > 120 ? `${comm?.content?.substring(0, 120)}...` : comm?.content}
                  </p>
                </div>

                {comm?.response && (
                  <div className="bg-muted/50 rounded-lg p-3 mb-3">
                    <div className="flex items-center space-x-2 mb-1">
                      <Icon name="CornerDownRight" size={14} className="text-primary" />
                      <span className="text-xs font-medium text-primary">Customer Response</span>
                    </div>
                    <p className="text-sm text-foreground">{comm?.response}</p>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center space-x-4">
                    <span className="capitalize">{comm?.channel}</span>
                    <span className="capitalize">{comm?.type}</span>
                    {comm?.campaignId && <span>Campaign: {comm?.campaignId}</span>}
                  </div>
                  <div className="flex items-center space-x-2">
                    {comm?.type === 'inbound' && (
                      <Button variant="ghost" size="sm" className="h-6 px-2">
                        <Icon name="Reply" size={12} className="mr-1" />
                        Reply
                      </Button>
                    )}
                    <Button variant="ghost" size="sm" className="h-6 px-2">
                      <Icon name="MoreHorizontal" size={12} />
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CommunicationTimeline;