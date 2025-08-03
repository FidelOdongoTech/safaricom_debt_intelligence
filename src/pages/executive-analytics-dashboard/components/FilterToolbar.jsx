import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const FilterToolbar = ({ onFiltersChange }) => {
  const [activeFilters, setActiveFilters] = useState({
    region: 'all',
    customerTier: 'all',
    strategy: 'all',
    dateRange: '30d'
  });

  const regionOptions = [
    { value: 'all', label: 'All Regions' },
    { value: 'nairobi', label: 'Nairobi' },
    { value: 'mombasa', label: 'Mombasa' },
    { value: 'kisumu', label: 'Kisumu' },
    { value: 'nakuru', label: 'Nakuru' },
    { value: 'eldoret', label: 'Eldoret' }
  ];

  const tierOptions = [
    { value: 'all', label: 'All Tiers' },
    { value: 'premium', label: 'Premium' },
    { value: 'standard', label: 'Standard' },
    { value: 'basic', label: 'Basic' }
  ];

  const strategyOptions = [
    { value: 'all', label: 'All Strategies' },
    { value: 'automated', label: 'Automated' },
    { value: 'personal', label: 'Personal Touch' },
    { value: 'legal', label: 'Legal Action' },
    { value: 'payment_plan', label: 'Payment Plans' }
  ];

  const dateRangeOptions = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: '1y', label: 'Last Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...activeFilters, [key]: value };
    setActiveFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const clearAllFilters = () => {
    const defaultFilters = {
      region: 'all',
      customerTier: 'all',
      strategy: 'all',
      dateRange: '30d'
    };
    setActiveFilters(defaultFilters);
    onFiltersChange?.(defaultFilters);
  };

  const getActiveFilterCount = () => {
    return Object.values(activeFilters)?.filter(value => value !== 'all' && value !== '30d')?.length;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={20} className="text-muted-foreground" />
          <h3 className="text-sm font-medium text-foreground">Smart Filters</h3>
          {getActiveFilterCount() > 0 && (
            <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full">
              {getActiveFilterCount()}
            </span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="RotateCcw"
            iconPosition="left"
            onClick={clearAllFilters}
            disabled={getActiveFilterCount() === 0}
          >
            Clear All
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
          >
            Export
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Select
          label="Region"
          options={regionOptions}
          value={activeFilters?.region}
          onChange={(value) => handleFilterChange('region', value)}
          className="w-full"
        />
        
        <Select
          label="Customer Tier"
          options={tierOptions}
          value={activeFilters?.customerTier}
          onChange={(value) => handleFilterChange('customerTier', value)}
          className="w-full"
        />
        
        <Select
          label="Collection Strategy"
          options={strategyOptions}
          value={activeFilters?.strategy}
          onChange={(value) => handleFilterChange('strategy', value)}
          className="w-full"
        />
        
        <Select
          label="Date Range"
          options={dateRangeOptions}
          value={activeFilters?.dateRange}
          onChange={(value) => handleFilterChange('dateRange', value)}
          className="w-full"
        />
      </div>
      {getActiveFilterCount() > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Info" size={16} />
            <span>
              Showing results for {getActiveFilterCount()} active filter{getActiveFilterCount() > 1 ? 's' : ''}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterToolbar;