import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const FilterBar = ({ filters, onFilterChange, onSaveView, onExport }) => {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [dateRange, setDateRange] = useState({ start: '2025-07-01', end: '2025-07-31' });

  const segmentOptions = [
    { value: 'all', label: 'All Segments' },
    { value: 'premium', label: 'Premium' },
    { value: 'high-value', label: 'High Value' },
    { value: 'standard', label: 'Standard' },
    { value: 'basic', label: 'Basic' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'critical', label: 'Critical' },
    { value: 'escalated', label: 'Escalated' },
    { value: 'active-collection', label: 'Active Collection' },
    { value: 'early-stage', label: 'Early Stage' },
    { value: 'monitoring', label: 'Monitoring' }
  ];

  const agentOptions = [
    { value: 'all', label: 'All Agents' },
    { value: 'mary-wanjiku', label: 'Mary Wanjiku' },
    { value: 'john-mwangi', label: 'John Mwangi' },
    { value: 'grace-akinyi', label: 'Grace Akinyi' },
    { value: 'james-kiprotich', label: 'James Kiprotich' },
    { value: 'hassan-ali', label: 'Hassan Ali' }
  ];

  const savedViews = [
    { value: 'high-risk-customers', label: 'High Risk Customers' },
    { value: 'overdue-payments', label: 'Overdue Payments' },
    { value: 'recent-contacts', label: 'Recent Contacts' },
    { value: 'payment-plans', label: 'Active Payment Plans' }
  ];

  const handleRiskScoreChange = (type, value) => {
    onFilterChange({
      ...filters,
      riskScore: {
        ...filters?.riskScore,
        [type]: parseInt(value)
      }
    });
  };

  const handleAmountChange = (type, value) => {
    onFilterChange({
      ...filters,
      outstandingAmount: {
        ...filters?.outstandingAmount,
        [type]: parseInt(value)
      }
    });
  };

  const clearAllFilters = () => {
    onFilterChange({
      segment: 'all',
      status: 'all',
      agent: 'all',
      riskScore: { min: 0, max: 100 },
      outstandingAmount: { min: 0, max: 100000 },
      dateRange: { start: '', end: '' }
    });
    setDateRange({ start: '2025-07-01', end: '2025-07-31' });
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters?.segment !== 'all') count++;
    if (filters?.status !== 'all') count++;
    if (filters?.agent !== 'all') count++;
    if (filters?.riskScore?.min > 0 || filters?.riskScore?.max < 100) count++;
    if (filters?.outstandingAmount?.min > 0 || filters?.outstandingAmount?.max < 100000) count++;
    return count;
  };

  return (
    <div className="bg-card border-b border-border">
      {/* Main Filter Bar */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <h2 className="text-lg font-semibold text-foreground">Analytics Workbench</h2>
            <div className="flex items-center space-x-2">
              <Icon name="Filter" size={16} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {getActiveFilterCount()} filters active
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Select
              options={savedViews}
              value=""
              onChange={(value) => console.log('Load saved view:', value)}
              placeholder="Load saved view"
              className="w-48"
            />
            <Button variant="outline" size="sm" iconName="Save" onClick={onSaveView}>
              Save View
            </Button>
            <Button variant="outline" size="sm" iconName="Download" onClick={onExport}>
              Export
            </Button>
          </div>
        </div>

        {/* Quick Filters */}
        <div className="grid grid-cols-6 gap-4 mb-4">
          <Select
            label="Customer Segment"
            options={segmentOptions}
            value={filters?.segment}
            onChange={(value) => onFilterChange({ ...filters, segment: value })}
          />
          
          <Select
            label="Collection Status"
            options={statusOptions}
            value={filters?.status}
            onChange={(value) => onFilterChange({ ...filters, status: value })}
          />
          
          <Select
            label="Assigned Agent"
            options={agentOptions}
            value={filters?.agent}
            onChange={(value) => onFilterChange({ ...filters, agent: value })}
          />
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Date From</label>
            <input
              type="date"
              value={dateRange?.start}
              onChange={(e) => setDateRange({ ...dateRange, start: e?.target?.value })}
              className="w-full px-3 py-2 text-sm bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Date To</label>
            <input
              type="date"
              value={dateRange?.end}
              onChange={(e) => setDateRange({ ...dateRange, end: e?.target?.value })}
              className="w-full px-3 py-2 text-sm bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <div className="flex items-end">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAdvanced(!showAdvanced)}
              iconName={showAdvanced ? "ChevronUp" : "ChevronDown"}
              className="w-full"
            >
              Advanced
            </Button>
          </div>
        </div>

        {/* Advanced Filters */}
        {showAdvanced && (
          <div className="border-t border-border pt-4">
            <div className="grid grid-cols-2 gap-6">
              {/* Risk Score Range */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Risk Score Range: {filters?.riskScore?.min} - {filters?.riskScore?.max}
                </label>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-muted-foreground mb-1">Minimum</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={filters?.riskScore?.min}
                      onChange={(e) => handleRiskScoreChange('min', e?.target?.value)}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-muted-foreground mb-1">Maximum</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={filters?.riskScore?.max}
                      onChange={(e) => handleRiskScoreChange('max', e?.target?.value)}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Outstanding Amount Range */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Outstanding Amount: KES {filters?.outstandingAmount?.min?.toLocaleString()} - KES {filters?.outstandingAmount?.max?.toLocaleString()}
                </label>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-muted-foreground mb-1">Minimum</label>
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      step="1000"
                      value={filters?.outstandingAmount?.min}
                      onChange={(e) => handleAmountChange('min', e?.target?.value)}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-muted-foreground mb-1">Maximum</label>
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      step="1000"
                      value={filters?.outstandingAmount?.max}
                      onChange={(e) => handleAmountChange('max', e?.target?.value)}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filter Actions */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={clearAllFilters} iconName="X">
              Clear All Filters
            </Button>
            <span className="text-sm text-muted-foreground">
              Showing 1,247 customers matching current filters
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" iconName="RefreshCw">
              Refresh Data
            </Button>
            <Button variant="default" size="sm" iconName="Play">
              Apply Filters
            </Button>
          </div>
        </div>
      </div>
      {/* Active Filter Tags */}
      {getActiveFilterCount() > 0 && (
        <div className="px-4 pb-4">
          <div className="flex items-center space-x-2 flex-wrap">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {filters?.segment !== 'all' && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                Segment: {segmentOptions?.find(opt => opt?.value === filters?.segment)?.label}
                <button
                  onClick={() => onFilterChange({ ...filters, segment: 'all' })}
                  className="ml-1 hover:text-primary/80"
                >
                  <Icon name="X" size={12} />
                </button>
              </span>
            )}
            {filters?.status !== 'all' && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary">
                Status: {statusOptions?.find(opt => opt?.value === filters?.status)?.label}
                <button
                  onClick={() => onFilterChange({ ...filters, status: 'all' })}
                  className="ml-1 hover:text-secondary/80"
                >
                  <Icon name="X" size={12} />
                </button>
              </span>
            )}
            {filters?.agent !== 'all' && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-warning/10 text-warning">
                Agent: {agentOptions?.find(opt => opt?.value === filters?.agent)?.label}
                <button
                  onClick={() => onFilterChange({ ...filters, agent: 'all' })}
                  className="ml-1 hover:text-warning/80"
                >
                  <Icon name="X" size={12} />
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterBar;