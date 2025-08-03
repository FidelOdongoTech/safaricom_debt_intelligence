import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import ChannelSelector from './components/ChannelSelector';
import CommunicationTimeline from './components/CommunicationTimeline';
import MessageComposer from './components/MessageComposer';
import CampaignManager from './components/CampaignManager';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const CustomerCommunicationHub = () => {
  const [selectedChannels, setSelectedChannels] = useState(['sms', 'email']);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [activeView, setActiveView] = useState('timeline');
  const [connectionStatus, setConnectionStatus] = useState({
    sms: 'connected',
    email: 'connected',
    call: 'warning',
    whatsapp: 'connected'
  });
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'success',
      message: 'SMS campaign "July Reminders" completed successfully',
      timestamp: new Date(Date.now() - 300000)
    },
    {
      id: 2,
      type: 'warning',
      message: 'Call center integration experiencing delays',
      timestamp: new Date(Date.now() - 600000)
    }
  ]);

  const handleChannelToggle = (channelId) => {
    setSelectedChannels(prev => 
      prev?.includes(channelId)
        ? prev?.filter(id => id !== channelId)
        : [...prev, channelId]
    );
  };

  const handleMessageSelect = (message) => {
    setSelectedMessage(message);
    setActiveView('timeline');
  };

  const handleSendMessage = (messageData) => {
    console.log('Sending message:', messageData);
    
    // Add success notification
    const newNotification = {
      id: Date.now(),
      type: 'success',
      message: `Message sent successfully to ${messageData?.bulkMode ? 'customer segment' : 'recipient'}`,
      timestamp: new Date()
    };
    
    setNotifications(prev => [newNotification, ...prev?.slice(0, 4)]);
  };

  const handleScheduleMessage = (messageData) => {
    console.log('Scheduling message:', messageData);
    
    // Add success notification
    const newNotification = {
      id: Date.now(),
      type: 'success',
      message: `Message scheduled for ${messageData?.scheduledDate} at ${messageData?.scheduledTime}`,
      timestamp: new Date()
    };
    
    setNotifications(prev => [newNotification, ...prev?.slice(0, 4)]);
  };

  const handleCreateCampaign = (campaignData) => {
    console.log('Creating campaign:', campaignData);
    
    // Add success notification
    const newNotification = {
      id: Date.now(),
      type: 'success',
      message: `Campaign "${campaignData?.name}" created successfully`,
      timestamp: new Date()
    };
    
    setNotifications(prev => [newNotification, ...prev?.slice(0, 4)]);
  };

  const dismissNotification = (notificationId) => {
    setNotifications(prev => prev?.filter(n => n?.id !== notificationId));
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'error': return 'XCircle';
      default: return 'Info';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success': return 'border-success bg-success/10 text-success';
      case 'warning': return 'border-warning bg-warning/10 text-warning';
      case 'error': return 'border-error bg-error/10 text-error';
      default: return 'border-primary bg-primary/10 text-primary';
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey) {
        switch (event.key) {
          case 'Enter':
            event.preventDefault();
            // Focus on message composer
            break;
          case '1':
            event.preventDefault();
            setActiveView('timeline');
            break;
          case '2':
            event.preventDefault();
            setActiveView('campaigns');
            break;
          default:
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16 h-screen flex flex-col">
        {/* Top Bar */}
        <div className="bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Icon name="MessageSquare" size={24} className="text-primary" />
                <h1 className="text-2xl font-bold text-foreground">Communication Hub</h1>
              </div>
              
              {/* View Toggle */}
              <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
                <button
                  onClick={() => setActiveView('timeline')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeView === 'timeline' ?'bg-card text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name="MessageSquare" size={16} className="mr-2" />
                  Timeline
                </button>
                <button
                  onClick={() => setActiveView('campaigns')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeView === 'campaigns' ?'bg-card text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name="Megaphone" size={16} className="mr-2" />
                  Campaigns
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="hidden lg:flex items-center space-x-6 text-sm">
              <div className="text-center">
                <p className="text-muted-foreground">Today's Messages</p>
                <p className="font-semibold text-foreground">1,247</p>
              </div>
              <div className="text-center">
                <p className="text-muted-foreground">Response Rate</p>
                <p className="font-semibold text-success">23.4%</p>
              </div>
              <div className="text-center">
                <p className="text-muted-foreground">Active Campaigns</p>
                <p className="font-semibold text-primary">3</p>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications */}
        {notifications?.length > 0 && (
          <div className="bg-card border-b border-border px-6 py-2">
            <div className="flex items-center space-x-4 overflow-x-auto">
              {notifications?.slice(0, 3)?.map((notification) => (
                <div
                  key={notification?.id}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg border text-sm whitespace-nowrap ${getNotificationColor(notification?.type)}`}
                >
                  <Icon name={getNotificationIcon(notification?.type)} size={16} />
                  <span>{notification?.message}</span>
                  <button
                    onClick={() => dismissNotification(notification?.id)}
                    className="ml-2 hover:opacity-70"
                  >
                    <Icon name="X" size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          {activeView === 'timeline' ? (
            <>
              {/* Channel Selector - Left Sidebar (20%) */}
              <div className="w-80 flex-shrink-0 hidden lg:block">
                <ChannelSelector
                  selectedChannels={selectedChannels}
                  onChannelToggle={handleChannelToggle}
                  connectionStatus={connectionStatus}
                />
              </div>

              {/* Communication Timeline - Center (50%) */}
              <div className="flex-1 min-w-0">
                <CommunicationTimeline
                  selectedChannels={selectedChannels}
                  onMessageSelect={handleMessageSelect}
                />
              </div>

              {/* Message Composer - Right Panel (30%) */}
              <div className="w-96 flex-shrink-0 hidden xl:block">
                <MessageComposer
                  selectedMessage={selectedMessage}
                  onSendMessage={handleSendMessage}
                  onScheduleMessage={handleScheduleMessage}
                />
              </div>
            </>
          ) : (
            /* Campaign Manager - Full Width */
            (<div className="flex-1 p-6 overflow-y-auto">
              <CampaignManager onCreateCampaign={handleCreateCampaign} />
            </div>)
          )}
        </div>

        {/* Mobile Message Composer Toggle */}
        <div className="xl:hidden fixed bottom-6 right-6 z-40">
          <Button
            size="lg"
            className="rounded-full shadow-lg"
            onClick={() => {
              // Toggle mobile composer modal
              console.log('Toggle mobile composer');
            }}
          >
            <Icon name="Edit3" size={20} />
          </Button>
        </div>

        {/* Mobile Channel Selector Toggle */}
        <div className="lg:hidden fixed bottom-6 left-6 z-40">
          <Button
            variant="outline"
            size="lg"
            className="rounded-full shadow-lg"
            onClick={() => {
              // Toggle mobile channel selector
              console.log('Toggle mobile channels');
            }}
          >
            <Icon name="Filter" size={20} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CustomerCommunicationHub;