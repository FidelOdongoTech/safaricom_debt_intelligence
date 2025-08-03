import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import QueueStatsHeader from './components/QueueStatsHeader';
import FilterSidebar from './components/FilterSidebar';
import QueueDataGrid from './components/QueueDataGrid';
import CustomerDetailsPanel from './components/CustomerDetailsPanel';

const CollectionQueueManagementSystem = () => {
  const [selectedAccounts, setSelectedAccounts] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [customFilters, setCustomFilters] = useState([
    { id: 'my-saved-filter', name: 'High Value Overdue', count: 45 }
  ]);

  const queueStats = {
    totalQueue: 2847,
    highPriority: 156,
    todayAssigned: 89,
    completed: 234
  };

  const agentInfo = {
    name: 'Sarah Mwangi',
    workload: 45
  };

  useEffect(() => {
    // Keyboard navigation handlers
    const handleKeyDown = (e) => {
      if (e?.target?.tagName === 'INPUT' || e?.target?.tagName === 'TEXTAREA') return;
      
      switch (e?.key) {
        case ' ':
          e?.preventDefault();
          // Space to claim account
          if (selectedCustomer) {
            handleBulkAction('claim');
          }
          break;
        case 'Enter':
          e?.preventDefault();
          // Enter to contact
          if (selectedCustomer) {
            handleCustomerAction('call', selectedCustomer);
          }
          break;
        case 'Escape':
          // Escape to close panels
          setSelectedCustomer(null);
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedCustomer]);

  const handleAccountSelect = (accountIds) => {
    setSelectedAccounts(accountIds);
  };

  const handleAccountClick = (account) => {
    setSelectedCustomer(account);
  };

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    // In a real app, this would trigger data refetch based on filter
  };

  const handleSaveFilter = (filterName) => {
    const newFilter = {
      id: `custom-${Date.now()}`,
      name: filterName,
      count: Math.floor(Math.random() * 100) + 1
    };
    setCustomFilters([...customFilters, newFilter]);
  };

  const handleBulkAction = (action) => {
    switch (action) {
      case 'assign': console.log('Bulk assign action for accounts:', selectedAccounts);
        // Show assignment dialog
        break;
      case 'escalate': console.log('Bulk escalate action for accounts:', selectedAccounts);
        // Show escalation dialog
        break;
      case 'export':
        console.log('Export action for accounts:', selectedAccounts);
        // Trigger export
        break;
      case 'claim': console.log('Claim account:', selectedCustomer?.id);
        // Claim current account
        break;
      default:
        break;
    }
  };

  const handleCustomerAction = (action, customer) => {
    switch (action) {
      case 'call': console.log('Calling customer:', customer?.customerName);
        // Integrate with calling system
        break;
      case 'sms': console.log('Sending SMS to customer:', customer?.customerName);
        // Show SMS template dialog
        break;
      case 'email': console.log('Sending email to customer:', customer?.customerName);
        // Show email template dialog
        break;
      case 'payment-plan': console.log('Setting up payment plan for customer:', customer?.customerName);
        // Navigate to payment plan setup
        break;
      case 'escalate': console.log('Escalating customer:', customer?.customerName);
        // Show escalation dialog
        break;
      case 'update-status': console.log('Updating status for customer:', customer?.customerName);
        // Show status update dialog
        break;
      default:
        break;
    }
  };

  const handleCloseCustomerPanel = () => {
    setSelectedCustomer(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      
      <div className="pt-16 h-screen flex flex-col">
        <QueueStatsHeader
          stats={queueStats}
          agentInfo={agentInfo}
          onBulkAction={handleBulkAction}
        />
        
        <div className="flex-1 flex overflow-hidden">
          <FilterSidebar
            activeFilter={activeFilter}
            onFilterChange={handleFilterChange}
            customFilters={customFilters}
            onSaveFilter={handleSaveFilter}
          />
          
          <QueueDataGrid
            selectedAccounts={selectedAccounts}
            onAccountSelect={handleAccountSelect}
            onAccountClick={handleAccountClick}
            filter={activeFilter}
          />
          
          <CustomerDetailsPanel
            selectedCustomer={selectedCustomer}
            onClose={handleCloseCustomerPanel}
            onAction={handleCustomerAction}
          />
        </div>
      </div>
    </div>
  );
};

export default CollectionQueueManagementSystem;