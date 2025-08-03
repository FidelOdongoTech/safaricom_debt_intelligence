import React, { useState, useEffect } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import Input from '../../components/ui/Input';
import PTSummaryCards from './components/PTSummaryCards';
import PTDataGrid from './components/PTDataGrid';
import PTFilterSidebar from './components/PTFilterSidebar';
import CreatePTModal from './components/CreatePTModal';
import PTAnalytics from './components/PTAnalytics';

const PromisesToPayPage = () => {
  const [ptpData, setPtpData] = useState([]);
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    dateFrom: '',
    dateTo: '',
    agentName: '',
    sortBy: 'promiseDate',
    sortOrder: 'asc'
  });
  const [pagination, setPagination] = useState({
    current: 1,
    limit: 10,
    total: 0,
    totalRecords: 0
  });
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [selectedPTP, setSelectedPTP] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Fetch PTP data
  const fetchPTPs = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        page: pagination.current,
        limit: pagination.limit,
        ...filters
      });

      const response = await fetch(`http://localhost:3002/api/promises-to-pay?${queryParams}`);
      const result = await response.json();

      if (result.success) {
        setPtpData(result.data);
        setSummary(result.summary);
        setPagination(prev => ({
          ...prev,
          total: result.pagination.total,
          totalRecords: result.pagination.totalRecords
        }));
      }
    } catch (error) {
      console.error('Error fetching PTPs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPTPs();
  }, [filters, pagination.current, pagination.limit, refreshTrigger]);

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    setPagination(prev => ({ ...prev, current: 1 }));
  };

  const handlePageChange = (page) => {
    setPagination(prev => ({ ...prev, current: page }));
  };

  const handleCreatePTP = async (ptpData) => {
    try {
      const response = await fetch('http://localhost:3002/api/promises-to-pay', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(ptpData),
      });

      const result = await response.json();
      if (result.success) {
        setShowCreateModal(false);
        setRefreshTrigger(prev => prev + 1);
        // Show success message
        console.log('PTP created successfully');
      }
    } catch (error) {
      console.error('Error creating PTP:', error);
    }
  };

  const handleUpdatePTP = async (id, updateData) => {
    try {
      const response = await fetch(`http://localhost:3002/api/promises-to-pay/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData),
      });

      const result = await response.json();
      if (result.success) {
        setRefreshTrigger(prev => prev + 1);
        console.log('PTP updated successfully');
      }
    } catch (error) {
      console.error('Error updating PTP:', error);
    }
  };

  const handleDeletePTP = async (id) => {
    if (window.confirm('Are you sure you want to delete this Promise to Pay?')) {
      try {
        const response = await fetch(`http://localhost:3002/api/promises-to-pay/${id}`, {
          method: 'DELETE',
        });

        const result = await response.json();
        if (result.success) {
          setRefreshTrigger(prev => prev + 1);
          console.log('PTP deleted successfully');
        }
      } catch (error) {
        console.error('Error deleting PTP:', error);
      }
    }
  };

  const statusOptions = [
    { value: '', label: 'All Statuses' },
    { value: 'pending', label: 'Pending' },
    { value: 'kept', label: 'Kept' },
    { value: 'broken', label: 'Broken' },
    { value: 'overdue', label: 'Overdue' },
    { value: 'partial', label: 'Partial' }
  ];

  const priorityOptions = [
    { value: '', label: 'All Priorities' },
    { value: 'critical', label: 'Critical' },
    { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' }
  ];

  const sortOptions = [
    { value: 'promiseDate', label: 'Promise Date' },
    { value: 'createdDate', label: 'Created Date' },
    { value: 'promisedAmount', label: 'Amount' },
    { value: 'priority', label: 'Priority' },
    { value: 'status', label: 'Status' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed Header */}
      <div className="z-40 bg-background border-b border-border shadow-soft">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Promises to Pay</h1>
              <p className="text-sm text-muted-foreground">
                Manage customer payment commitments and track performance
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                iconName="BarChart3"
                iconPosition="left"
                onClick={() => setShowAnalytics(!showAnalytics)}
              >
                Analytics
              </Button>
              
              <Button
                variant="default"
                size="sm"
                iconName="Plus"
                iconPosition="left"
                onClick={() => setShowCreateModal(true)}
              >
                New Promise
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar Filters */}
        <PTFilterSidebar
          filters={filters}
          onFiltersChange={handleFilterChange}
          summary={summary}
        />

        {/* Main Content */}
        <div className="flex-1 px-6 py-6 space-y-6">
          {/* Quick Filters Bar */}
          <div className="flex items-center justify-between bg-card border border-border rounded-lg p-4">
            <div className="flex items-center space-x-4">
              <Select
                options={statusOptions}
                value={filters.status}
                onChange={(value) => handleFilterChange({ status: value })}
                className="w-40"
                placeholder="Status"
              />
              
              <Select
                options={priorityOptions}
                value={filters.priority}
                onChange={(value) => handleFilterChange({ priority: value })}
                className="w-40"
                placeholder="Priority"
              />
              
              <Input
                type="date"
                value={filters.dateFrom}
                onChange={(e) => handleFilterChange({ dateFrom: e.target.value })}
                className="w-40"
                placeholder="From Date"
              />
              
              <Input
                type="date"
                value={filters.dateTo}
                onChange={(e) => handleFilterChange({ dateTo: e.target.value })}
                className="w-40"
                placeholder="To Date"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Select
                options={sortOptions}
                value={filters.sortBy}
                onChange={(value) => handleFilterChange({ sortBy: value })}
                className="w-40"
              />
              
              <Button
                variant="outline"
                size="sm"
                iconName={filters.sortOrder === 'asc' ? 'ArrowUp' : 'ArrowDown'}
                onClick={() => handleFilterChange({ 
                  sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc' 
                })}
              />
              
              <Button
                variant="outline"
                size="sm"
                iconName="RotateCcw"
                onClick={() => setRefreshTrigger(prev => prev + 1)}
              >
                Refresh
              </Button>
            </div>
          </div>

          {/* Summary Cards */}
          <PTSummaryCards summary={summary} loading={loading} />

          {/* Analytics Panel */}
          {showAnalytics && (
            <PTAnalytics />
          )}

          {/* Data Grid */}
          <PTDataGrid
            data={ptpData}
            loading={loading}
            pagination={pagination}
            onPageChange={handlePageChange}
            onUpdatePTP={handleUpdatePTP}
            onDeletePTP={handleDeletePTP}
            onSelectPTP={setSelectedPTP}
          />
        </div>
      </div>

      {/* Create PTP Modal */}
      {showCreateModal && (
        <CreatePTModal
          onClose={() => setShowCreateModal(false)}
          onSubmit={handleCreatePTP}
        />
      )}
    </div>
  );
};

export default PromisesToPayPage;

