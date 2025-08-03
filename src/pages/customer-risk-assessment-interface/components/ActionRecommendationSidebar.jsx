import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ActionRecommendationSidebar = ({ customer }) => {
  const [selectedAction, setSelectedAction] = useState(null);
  const [actionHistory, setActionHistory] = useState([]);
  const [showScheduler, setShowScheduler] = useState(false);

  const priorityOptions = [
    { value: 'high', label: 'High Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'low', label: 'Low Priority' }
  ];

  const channelOptions = [
    { value: 'sms', label: 'SMS' },
    { value: 'call', label: 'Phone Call' },
    { value: 'email', label: 'Email' },
    { value: 'whatsapp', label: 'WhatsApp' }
  ];

  const getRecommendations = () => {
    if (!customer) return [];

    const baseRecommendations = [
      {
        id: 'payment_plan',
        type: 'Payment Plan',
        title: 'Offer Flexible Payment Plan',
        description: 'Based on payment history, customer may benefit from a structured payment plan',
        priority: 'high',
        confidence: 85,
        estimatedSuccess: 70,
        channel: 'call',
        timing: 'Morning (9-11 AM)',
        icon: 'CreditCard',
        color: 'blue'
      },
      {
        id: 'sms_reminder',
        type: 'Communication',
        title: 'Send Payment Reminder SMS',
        description: 'Customer responds better to SMS communications based on historical data',
        priority: 'high',
        confidence: 92,
        estimatedSuccess: 65,
        channel: 'sms',
        timing: 'Immediate',
        icon: 'MessageSquare',
        color: 'green'
      },
      {
        id: 'discount_offer',
        type: 'Incentive',
        title: 'Settlement Discount Offer',
        description: 'Offer 15% discount for full payment within 7 days',
        priority: 'medium',
        confidence: 78,
        estimatedSuccess: 55,
        channel: 'call',
        timing: 'Afternoon (2-4 PM)',
        icon: 'Percent',
        color: 'orange'
      },
      {
        id: 'escalation',
        type: 'Escalation',
        title: 'Escalate to Senior Agent',
        description: 'Account requires senior agent intervention due to high risk score',
        priority: 'high',
        confidence: 88,
        estimatedSuccess: 45,
        channel: 'call',
        timing: 'Business Hours',
        icon: 'AlertTriangle',
        color: 'red'
      }
    ];

    // Adjust recommendations based on customer risk score
    if (customer?.riskScore >= 80) {
      return baseRecommendations?.filter(rec => rec?.priority === 'high');
    } else if (customer?.riskScore >= 60) {
      return baseRecommendations?.filter(rec => rec?.priority !== 'low');
    }
    
    return baseRecommendations;
  };

  const paymentPlanOptions = [
    {
      id: 'plan_3m',
      name: '3-Month Plan',
      monthlyAmount: Math.round(customer?.outstandingAmount / 3) || 0,
      totalAmount: customer?.outstandingAmount || 0,
      description: 'Pay in 3 equal monthly installments'
    },
    {
      id: 'plan_6m',
      name: '6-Month Plan',
      monthlyAmount: Math.round(customer?.outstandingAmount / 6) || 0,
      totalAmount: customer?.outstandingAmount || 0,
      description: 'Pay in 6 equal monthly installments'
    },
    {
      id: 'plan_custom',
      name: 'Custom Plan',
      monthlyAmount: 0,
      totalAmount: customer?.outstandingAmount || 0,
      description: 'Negotiate custom payment terms'
    }
  ];

  const handleActionSelect = (action) => {
    setSelectedAction(action);
  };

  const handleExecuteAction = (action) => {
    const newHistoryItem = {
      id: Date.now(),
      action: action?.title,
      type: action?.type,
      timestamp: new Date()?.toISOString(),
      status: 'executed',
      channel: action?.channel
    };

    setActionHistory(prev => [newHistoryItem, ...prev?.slice(0, 9)]);
    setSelectedAction(null);
    
    // Show success message or handle execution logic
    console.log('Executing action:', action);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getActionColor = (color) => {
    const colors = {
      blue: 'text-blue-600 bg-blue-100',
      green: 'text-green-600 bg-green-100',
      orange: 'text-orange-600 bg-orange-100',
      red: 'text-red-600 bg-red-100'
    };
    return colors?.[color] || colors?.blue;
  };

  if (!customer) {
    return (
      <div className="w-80 bg-card border border-border rounded-lg p-6 shadow-soft">
        <div className="text-center">
          <Icon name="Target" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No Recommendations</h3>
          <p className="text-sm text-muted-foreground">Select a customer to view AI-powered action recommendations.</p>
        </div>
      </div>
    );
  }

  const recommendations = getRecommendations();

  return (
    <div className="w-80 bg-card border border-border rounded-lg shadow-soft">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Icon name="Target" size={20} />
            <span>AI Recommendations</span>
          </h3>
          <Button variant="ghost" size="sm" iconName="RefreshCw">
            Refresh
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Personalized actions for {customer?.name}
        </p>
      </div>
      {/* Recommendations List */}
      <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
        {recommendations?.map((recommendation) => (
          <div
            key={recommendation?.id}
            className={`p-4 border rounded-lg cursor-pointer transition-quick hover:shadow-medium ${
              selectedAction?.id === recommendation?.id ? 'border-primary bg-primary/5' : 'border-border'
            }`}
            onClick={() => handleActionSelect(recommendation)}
          >
            <div className="flex items-start space-x-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getActionColor(recommendation?.color)}`}>
                <Icon name={recommendation?.icon} size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium text-foreground text-sm">{recommendation?.title}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(recommendation?.priority)}`}>
                    {recommendation?.priority}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{recommendation?.description}</p>
                
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-3">
                    <span className="text-muted-foreground">
                      <Icon name="Target" size={12} className="inline mr-1" />
                      {recommendation?.estimatedSuccess}% success
                    </span>
                    <span className="text-muted-foreground">
                      <Icon name="Brain" size={12} className="inline mr-1" />
                      {recommendation?.confidence}% confidence
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                  <span>
                    <Icon name="MessageSquare" size={12} className="inline mr-1" />
                    {recommendation?.channel}
                  </span>
                  <span>
                    <Icon name="Clock" size={12} className="inline mr-1" />
                    {recommendation?.timing}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Action Details */}
      {selectedAction && (
        <div className="p-4 border-t border-border">
          <h4 className="font-medium text-foreground mb-3">Action Details</h4>
          
          {selectedAction?.id === 'payment_plan' && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Recommended payment plans:</p>
              {paymentPlanOptions?.map((plan) => (
                <div key={plan?.id} className="p-3 border border-border rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-foreground text-sm">{plan?.name}</span>
                    <span className="text-sm text-primary font-medium">
                      KES {plan?.monthlyAmount?.toLocaleString()}/month
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{plan?.description}</p>
                </div>
              ))}
            </div>
          )}

          <div className="flex space-x-2 mt-4">
            <Button
              variant="default"
              size="sm"
              onClick={() => handleExecuteAction(selectedAction)}
              iconName="Play"
              iconPosition="left"
              fullWidth
            >
              Execute
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowScheduler(true)}
              iconName="Calendar"
            >
              Schedule
            </Button>
          </div>
        </div>
      )}
      {/* Recent Actions */}
      {actionHistory?.length > 0 && (
        <div className="p-4 border-t border-border">
          <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
            <Icon name="History" size={16} />
            <span>Recent Actions</span>
          </h4>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {actionHistory?.slice(0, 5)?.map((item) => (
              <div key={item?.id} className="flex items-center justify-between p-2 bg-muted/30 rounded-md">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{item?.action}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(item.timestamp)?.toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-xs text-muted-foreground">{item?.channel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Quick Actions */}
      <div className="p-4 border-t border-border">
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Phone"
            iconPosition="left"
            onClick={() => console.log('Quick call')}
          >
            Call
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="MessageSquare"
            iconPosition="left"
            onClick={() => console.log('Quick SMS')}
          >
            SMS
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Mail"
            iconPosition="left"
            onClick={() => console.log('Quick email')}
          >
            Email
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="FileText"
            iconPosition="left"
            onClick={() => console.log('Generate report')}
          >
            Report
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ActionRecommendationSidebar;