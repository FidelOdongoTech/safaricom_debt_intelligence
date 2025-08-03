import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const PTFilterSidebar = ({ filters, onFiltersChange, summary }) => {
  const handleClearFilters = () => {
    onFiltersChange({
      status: '',
      priority: '',
      dateFrom: '',
      dateTo: '',
      agentName: '',
      sortBy: 'promiseDate',
      sortOrder: 'asc'
    });
  };

  const quickFilters = [
    {
      label: 'Today\'s Promises',
      action: () => {
        const today = new Date().toISOString().split('T')[0];
        onFiltersChange({ dateFrom: today, dateTo: today });
      }
    },
    {
      label: 'Overdue',
      action: () => onFiltersChange({ status: 'overdue' })
    },
    {
      label: 'High Priority',
      action: () => onFiltersChange({ priority: 'high' })
    },
    {
      label: 'This Week',
      action: () => {
        const today = new Date();
        const weekStart = new Date(today.setDate(today.getDate() - today.getDay()));
        const weekEnd = new Date(today.setDate(today.getDate() - today.getDay() + 6));
        onFiltersChange({
          dateFrom: weekStart.toISOString().split('T')[0],
          dateTo: weekEnd.toISOString().split('T')[0]
        });
      }
    }
  ];

  const statusCounts = [
    { label: 'Pending', count: summary.pending || 0, color: 'yellow', status: 'pending' },
    { label: 'Kept', count: summary.kept || 0, color: 'green', status: 'kept' },
    { label: 'Broken', count: summary.broken || 0, color: 'red', status: 'broken' },
    { label: 'Overdue', count: summary.overdue || 0, color: 'orange', status: 'overdue' }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      yellow: 'bg-yellow-50 border-yellow-200 text-yellow-700 hover:bg-yellow-100',
      green: 'bg-green-50 border-green-200 text-green-700 hover:bg-green-100',
      red: 'bg-red-50 border-red-200 text-red-700 hover:bg-red-100',
      orange: 'bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100'
    };
    return colorMap[color] || colorMap.yellow;
  };

  return (
    <div className="w-80 bg-card border-r border-border h-screen overflow-y-auto">
      <div className="p-6 space-y-6">
        {/* Filter Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground flex items-center">
            <Icon name="Filter" size={20} className="mr-2" />
            Filters
          </h3>
          <Button
            variant="outline"
            size="sm"
            iconName="RotateCcw"
            onClick={handleClearFilters}
          >
            Clear
          </Button>
        </div>

        {/* Quick Filters */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Quick Filters</h4>
          <div className="space-y-2">
            {quickFilters.map((filter, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="w-full justify-start"
                onClick={filter.action}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Status Overview */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Status Overview</h4>
          <div className="space-y-2">
            {statusCounts.map((item, index) => (
              <button
                key={index}
                className={`w-full p-3 rounded-lg border text-left transition-colors ${getColorClasses(item.color)}`}
                onClick={() => onFiltersChange({ status: item.status })}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{item.label}</span>
                  <span className="text-lg font-bold">{item.count}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Agent Filter */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Filter by Agent</h4>
          <Input
            type="text"
            placeholder="Agent name..."
            value={filters.agentName}
            onChange={(e) => onFiltersChange({ agentName: e.target.value })}
            className="w-full"
          />
        </div>

        {/* Date Range */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Date Range</h4>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">From Date</label>
              <Input
                type="date"
                value={filters.dateFrom}
                onChange={(e) => onFiltersChange({ dateFrom: e.target.value })}
                className="w-full"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">To Date</label>
              <Input
                type="date"
                value={filters.dateTo}
                onChange={(e) => onFiltersChange({ dateTo: e.target.value })}
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="bg-muted/30 rounded-lg p-4">
          <h4 className="text-sm font-medium text-foreground mb-3">Summary</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total PTPs:</span>
              <span className="font-medium">{summary.total || 0}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Amount:</span>
              <span className="font-medium">
                KES {(summary.totalPromisedAmount || 0).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Keep Rate:</span>
              <span className="font-medium">
                {(summary.averageKeepRate || 0).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        {/* Help Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start">
            <Icon name="Info" size={16} className="text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
            <div className="text-sm text-blue-700">
              <p className="font-medium mb-1">Tips:</p>
              <ul className="text-xs space-y-1">
                <li>• Click status cards to filter by status</li>
                <li>• Use date filters to view specific periods</li>
                <li>• Search by agent name for performance tracking</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PTFilterSidebar;

