import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const MessageComposer = ({ selectedMessage, onSendMessage, onScheduleMessage }) => {
  const [activeTab, setActiveTab] = useState('compose');
  const [messageType, setMessageType] = useState('sms');
  const [recipients, setRecipients] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [isScheduled, setIsScheduled] = useState(false);
  const [bulkMode, setBulkMode] = useState(false);
  const [selectedSegment, setSelectedSegment] = useState('');
  const textareaRef = useRef(null);

  const messageTypeOptions = [
    { value: 'sms', label: 'SMS' },
    { value: 'email', label: 'Email' },
    { value: 'whatsapp', label: 'WhatsApp' }
  ];

  const templates = [
    {
      id: 'payment_reminder',
      name: 'Payment Reminder',
      type: 'sms',
      content: 'Dear {customerName}, your payment of KES {amount} is overdue. Please settle by {dueDate} to avoid service interruption.'
    },
    {
      id: 'payment_confirmation',
      name: 'Payment Confirmation',
      type: 'sms',
      content: 'Thank you {customerName}! We have received your payment of KES {amount}. Your account is now up to date.'
    },
    {
      id: 'final_notice',
      name: 'Final Notice',
      type: 'sms',
      content: 'FINAL NOTICE: {customerName}, your service will be suspended in 24 hours if payment of KES {amount} is not received.'
    },
    {
      id: 'payment_plan_offer',
      name: 'Payment Plan Offer',
      type: 'email',
      content: `Dear {customerName},\n\nWe understand that you may be experiencing financial difficulties. We would like to offer you a flexible payment plan for your outstanding balance of KES {amount}.\n\nPayment options:\n- Weekly payments of KES {weeklyAmount}\n- Monthly payments of KES {monthlyAmount}\n\nPlease contact us to discuss this further.\n\nBest regards,\nSafaricom Customer Care`
    },
    {
      id: 'demand_letter',
      name: 'Demand Letter',
      type: 'email',
      content: `DEMAND FOR PAYMENT

Date: {currentDate}

To: {customerName}
Account Number: {accountNumber}
Phone Number: {phoneNumber}

Dear {customerName},

RE: OUTSTANDING DEBT OF {currency} {amount}

This is a formal demand for payment of the above-mentioned outstanding amount on your Safaricom account.

ACCOUNT DETAILS:
- Account Number: {accountNumber}
- Outstanding Balance: {currency} {amount}
- Days Overdue: {daysOverdue}
- Last Payment Date: {lastPaymentDate}

DEMAND:
We hereby demand that you pay the full outstanding amount of {currency} {amount} within SEVEN (7) DAYS from the date of this letter.

CONSEQUENCES OF NON-PAYMENT:
If payment is not received within the specified period, we reserve the right to:
1. Suspend or terminate your Safaricom services
2. Report your account to Credit Reference Bureaus
3. Initiate legal proceedings for debt recovery
4. Charge additional interest and collection costs

PAYMENT OPTIONS:
- M-Pesa: Pay Bill 200200, Account: {accountNumber}
- Bank Transfer: Account details available on request
- Visit any Safaricom Shop

For payment arrangements or queries, contact us immediately at:
- Customer Care: 100 (from Safaricom line) or 0722000100
- Email: customercare@safaricom.co.ke

This letter serves as our final attempt to resolve this matter amicably before taking further action.

Yours faithfully,

SAFARICOM PLC
Collections Department

---
This is a computer-generated document and does not require a signature.`
    },
    {
      id: 'service_restoration',
      name: 'Service Restoration',
      type: 'sms',
      content: 'Good news {customerName}! Your Safaricom services have been restored following your payment. Thank you for settling your account.'
    },
    {
      id: 'whatsapp_payment_reminder',
      name: 'WhatsApp Payment Reminder',
      type: 'whatsapp',
      content: `Hello {customerName} 👋

Your Safaricom account has an outstanding balance of *{currency} {amount}* that is {daysOverdue} days overdue.

💳 *Quick Payment Options:*
• M-Pesa: Paybill 200200, Account: {accountNumber}
• *144# > Pay Bill > Safaricom
• Visit any Safaricom Shop

⚠️ Please settle this amount to avoid service interruption.

Need help? Reply to this message or call 100.

Thank you,
Safaricom Customer Care 📞`
    },
    {
      id: 'whatsapp_payment_plan',
      name: 'WhatsApp Payment Plan Offer',
      type: 'whatsapp',
      content: `Hi {customerName} 👋

We understand you may need flexible payment options for your outstanding balance of *{currency} {amount}*.

💡 *Payment Plan Options:*
• Weekly: {currency} {weeklyAmount}
• Monthly: {currency} {monthlyAmount}

✅ Benefits:
• Keep your services active
• Manageable payments
• No additional charges

Interested? Reply *YES* or call 100 to set up your plan.

Safaricom Customer Care 📱`
    }
  ];

  const customerSegments = [
    { value: 'high_risk', label: 'High Risk Customers (234)' },
    { value: 'overdue_30', label: '30+ Days Overdue (567)' },
    { value: 'payment_plan', label: 'Payment Plan Customers (123)' },
    { value: 'first_reminder', label: 'First Reminder Due (890)' },
    { value: 'high_value', label: 'High Value Customers (45)' }
  ];

  const templateOptions = templates?.filter(template => template?.type === messageType)?.map(template => ({
      value: template?.id,
      label: template?.name
    }));

  useEffect(() => {
    if (selectedMessage) {
      setMessageType(selectedMessage?.channel);
      setRecipients(selectedMessage?.customerPhone);
      setMessage('');
      setActiveTab('compose');
    }
  }, [selectedMessage]);

  useEffect(() => {
    if (selectedTemplate) {
      const template = templates?.find(t => t?.id === selectedTemplate);
      if (template) {
        setMessage(template?.content);
        if (template?.type === 'email' && !subject) {
          setSubject('Payment Reminder - Safaricom');
        }
      }
    }
  }, [selectedTemplate]);

  const handleSend = () => {
    debugger;
    const messageData = {
      type: messageType,
      recipients: bulkMode ? selectedSegment : recipients,
      subject: messageType === 'email' ? subject : '',
      content: message,
      scheduled: isScheduled,
      scheduledDate: isScheduled ? scheduledDate : null,
      scheduledTime: isScheduled ? scheduledTime : null,
      bulkMode,
      templateId: selectedTemplate
    };

    // Handle WhatsApp API integration
    if (messageType === 'whatsapp') {
      console.log("WhatsApp message functionality is currently disabled for demonstration purposes.");
      onSendMessage(messageData); // Fallback to regular send for demonstration
    } else if (isScheduled) {
      console.log("Scheduling message via onScheduleMessage.");
      onScheduleMessage(messageData);
    } else {
      console.log("Sending message via onSendMessage.");
      onSendMessage(messageData);
    }

    // Reset form
    if (!selectedMessage) {
      setRecipients('');
      setSubject('');
      setMessage('');
      setSelectedTemplate('');
    }
  };

  const handleWhatsAppSend = async (messageData) => {
    console.log("WhatsApp API integration is currently disabled.");
    // Original WhatsApp API integration code commented out
    // try {
    //   // WhatsApp API configuration for your specific endpoint
    //   console.log("Attempting to send WhatsApp message...");
    //   const whatsappConfig = {
    //     apiUrl: import.meta.env.VITE_WHATSAPP_API_URL || 'http://ec2-54-159-162-100.compute-1.amazonaws.com:31056',
    //     token: import.meta.env.VITE_WHATSAPP_API_TOKEN || '28k745f9yzkbeinb'
    //   };
    //   console.log("WhatsApp Config:", whatsappConfig);

    //   // Format phone number for WhatsApp (ensure + prefix)
    //   const formatPhoneNumber = (phone) => {
    //     // Remove any spaces or special characters except +
    //     let formatted = phone.replace(/[^\\d+]/g, '');
    //     // If it doesn't start with +, add it
    //     if (!formatted.startsWith('+')) {
    //       // If it starts with 0, replace with +254 (Kenya)
    //       if (formatted.startsWith('0')) {
    //         formatted = '+254' + formatted.substring(1);
    //       } else if (formatted.startsWith('254')) {
    //         formatted = '+' + formatted;
    //       } else {
    //         formatted = '+' + formatted;
    //       }
    //     }
    //     return formatted;
    //   };

    //   const recipients = messageData.bulkMode 
    //     ? await getSegmentPhoneNumbers(messageData.recipients)
    //     : messageData.recipients.split(',').map(r => r.trim());

    //   const sendPromises = recipients.map(async (recipient) => {
    //     const formattedPhone = formatPhoneNumber(recipient);
        
    //     const whatsappPayload = {
    //       token: whatsappConfig.token,
    //       to: formattedPhone,
    //       body: messageData.content
    //     };

    //     try {
    //       // Send to your WhatsApp API
    //       const response = await fetch(`${whatsappConfig.apiUrl}/whatsapp/chat`, {
    //         method: 'POST',
    //         headers: {
    //           'Content-Type': 'application/json'
    //         },
    //         body: JSON.stringify(whatsappPayload)
    //       });

    //       if (!response.ok) {
    //         const errorText = await response.text();
    //         console.error(`WhatsApp API error for ${formattedPhone}:`, errorText);
    //         return { success: false, phone: formattedPhone, error: errorText };
    //       }

    //       const result = await response.json();
    //       console.log(`WhatsApp message sent successfully to ${formattedPhone}:`, result);
    //       return { success: true, phone: formattedPhone, result };
    //     } catch (error) {
    //       console.error(`WhatsApp send error for ${formattedPhone}:`, error);
    //       return { success: false, phone: formattedPhone, error: error.message };
    //     }
    //   });

    //   // Wait for all messages to be sent
    //   const results = await Promise.all(sendPromises);
      
    //   // Log results
    //   const successful = results.filter(r => r.success);
    //   const failed = results.filter(r => !r.success);
      
    //   console.log(`WhatsApp batch send completed: ${successful.length} successful, ${failed.length} failed`);
      
    //   if (failed.length > 0) {
    //     console.error('Failed sends:', failed);
    //   }

    //   // Call the original onSendMessage for logging
    //   onSendMessage({
    //     ...messageData,
    //     whatsappResults: {
    //       successful: successful.length,
    //       failed: failed.length,
    //       details: results
    //     }
    //   });
    // } catch (error) {
    //   console.error('WhatsApp send error:', error);
    //   // Fallback to regular send
    //   onSendMessage(messageData);
    // }
  };

  const getSegmentPhoneNumbers = async (segmentId) => {
    // This would typically fetch from your backend
    // For now, return dummy data
    const segmentData = {
      'high_risk': ['+254712345678', '+254723456789'],
      'overdue_30': ['+254734567890', '+254745678901'],
      'payment_plan': ['+254756789012'],
      'first_reminder': ['+254767890123', '+254778901234'],
      'high_value': ['+254789012345']
    };
    return segmentData[segmentId] || [];
  };

  const insertVariable = (variable) => {
    const textarea = textareaRef?.current;
    if (textarea) {
      const start = textarea?.selectionStart;
      const end = textarea?.selectionEnd;
      const newMessage = message?.substring(0, start) + `{${variable}}` + message?.substring(end);
      setMessage(newMessage);
      
      // Set cursor position after inserted variable
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + variable?.length + 2;
        textarea?.focus();
      }, 0);
    }
  };

  const getCharacterCount = () => {
    if (messageType === 'sms') {
      const count = message?.length;
      const smsCount = Math.ceil(count / 160);
      return `${count}/160 (${smsCount} SMS)`;
    }
    return `${message?.length} characters`;
  };

  const tabs = [
    { id: 'compose', label: 'Compose', icon: 'Edit3' },
    { id: 'templates', label: 'Templates', icon: 'FileText' },
    { id: 'scheduled', label: 'Scheduled', icon: 'Clock' },
    { id: 'history', label: 'History', icon: 'History' }
  ];

  return (
    <div className="bg-card border-l border-border h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Message Composer</h2>
          <div className="flex items-center space-x-2">
            <Checkbox
              label="Bulk Mode"
              checked={bulkMode}
              onChange={(e) => setBulkMode(e?.target?.checked)}
              size="sm"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === tab?.id
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span className="hidden sm:inline">{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'compose' && (
          <div className="p-4 space-y-4">
            {/* Message Type */}
            <Select
              label="Message Type"
              options={messageTypeOptions}
              value={messageType}
              onChange={setMessageType}
            />

            {/* Recipients */}
            {bulkMode ? (
              <Select
                label="Customer Segment"
                options={customerSegments}
                value={selectedSegment}
                onChange={setSelectedSegment}
                placeholder="Select customer segment"
              />
            ) : (
              <Input
                label="Recipients"
                type="text"
                placeholder="Enter phone numbers or emails (comma separated)"
                value={recipients}
                onChange={(e) => setRecipients(e?.target?.value)}
              />
            )}

            {/* Subject (Email only) */}
            {messageType === 'email' && (
              <Input
                label="Subject"
                type="text"
                placeholder="Enter email subject"
                value={subject}
                onChange={(e) => setSubject(e?.target?.value)}
              />
            )}

            {/* Template Selection */}
            <Select
              label="Template (Optional)"
              options={[{ value: '', label: 'No template' }, ...templateOptions]}
              value={selectedTemplate}
              onChange={setSelectedTemplate}
              placeholder="Choose a template"
            />

            {/* Message Content */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">Message</label>
              <div className="relative">
                <textarea
                  ref={textareaRef}
                  value={message}
                  onChange={(e) => setMessage(e?.target?.value)}
                  placeholder="Type your message here..."
                  className="w-full h-32 p-3 border border-border rounded-lg resize-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  maxLength={messageType === 'sms' ? 1600 : undefined}
                />
                <div className="absolute bottom-2 right-2 text-xs text-muted-foreground">
                  {getCharacterCount()}
                </div>
              </div>
            </div>

            {/* Variable Insertion */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">Insert Variables</label>
              <div className="flex flex-wrap gap-2">
                {['customerName', 'amount', 'currency', 'daysOverdue', 'accountNumber', 'phoneNumber', 'currentDate', 'lastPaymentDate', 'weeklyAmount', 'monthlyAmount']?.map((variable) => (
                  <Button
                    key={variable}
                    variant="outline"
                    size="sm"
                    onClick={() => insertVariable(variable)}
                  >
                    {variable}
                  </Button>
                ))}
              </div>
            </div>

            {/* WhatsApp API Configuration Notice */}
            {messageType === 'whatsapp' && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-start space-x-2">
                  <Icon name="Info" size={16} className="text-blue-600 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-blue-800">WhatsApp API Configuration</p>
                    <p className="text-blue-700 mt-1">
                      Your WhatsApp API is configured and ready to use. Environment variables:
                    </p>
                    <ul className="text-blue-600 mt-2 space-y-1 text-xs">
                      <li>• REACT_APP_WHATSAPP_API_URL: {process.env.REACT_APP_WHATSAPP_API_URL || 'http://ec2-54-159-162-100.compute-1.amazonaws.com:31056'}</li>
                      <li>• REACT_APP_WHATSAPP_TOKEN: {process.env.REACT_APP_WHATSAPP_TOKEN ? '***configured***' : '28k745f9yzkbeinb'}</li>
                    </ul>
                    <p className="text-blue-600 mt-2 text-xs">
                      Phone numbers will be automatically formatted for international use (+254 for Kenya numbers).
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Scheduling */}
            <div className="space-y-3">
              <Checkbox
                label="Schedule for later"
                checked={isScheduled}
                onChange={(e) => setIsScheduled(e?.target?.checked)}
              />
              
              {isScheduled && (
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    label="Date"
                    type="date"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e?.target?.value)}
                    min={new Date()?.toISOString()?.split('T')?.[0]}
                  />
                  <Input
                    label="Time"
                    type="time"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e?.target?.value)}
                  />
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex space-x-3 pt-4 border-t border-border">
              <Button
                variant="default"
                onClick={handleSend}
                disabled={!message || (!recipients && !selectedSegment)}
                className="flex-1"
              >
                <Icon name={isScheduled ? "Clock" : "Send"} size={16} className="mr-2" />
                {isScheduled ? 'Schedule' : 'Send'} Message
              </Button>
              <Button variant="outline" onClick={() => setMessage('')}>
                <Icon name="Trash2" size={16} />
              </Button>
            </div>
          </div>
        )}

        {activeTab === 'templates' && (
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-foreground">Message Templates</h3>
              <Button variant="outline" size="sm">
                <Icon name="Plus" size={16} className="mr-2" />
                New Template
              </Button>
            </div>

            <div className="space-y-3">
              {templates?.map((template) => (
                <div
                  key={template?.id}
                  className="border border-border rounded-lg p-4 hover:border-primary/50 cursor-pointer transition-all duration-200"
                  onClick={() => {
                    setSelectedTemplate(template?.id);
                    setActiveTab('compose');
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-foreground">{template?.name}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      template?.type === 'sms' ? 'bg-primary/20 text-primary' :
                      template?.type === 'email'? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
                    }`}>
                      {template?.type?.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {template?.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'scheduled' && (
          <div className="p-4">
            <div className="text-center py-12">
              <Icon name="Clock" size={48} className="mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No scheduled messages</h3>
              <p className="text-muted-foreground">Schedule messages to send them at a specific time</p>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="p-4">
            <div className="text-center py-12">
              <Icon name="History" size={48} className="mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">Message history</h3>
              <p className="text-muted-foreground">Your sent messages will appear here</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageComposer;