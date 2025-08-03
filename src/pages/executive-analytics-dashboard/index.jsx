import React, { useState, useEffect } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import MetricCard from './components/MetricCard';
import CollectionHeatmap from './components/CollectionHeatmap';
import PredictiveChart from './components/PredictiveChart';
import FilterToolbar from './components/FilterToolbar';
import AlertPanel from './components/AlertPanel';
import IntegrationStatus from './components/IntegrationStatus';

const ExecutiveAnalyticsDashboard = () => {
  const [dateRange, setDateRange] = useState('30d');
  const [currency, setCurrency] = useState('KES');
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isExporting, setIsExporting] = useState(false);

  // Mock real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const dateRangeOptions = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: '1y', label: 'Last Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const currencyOptions = [
    { value: 'KES', label: 'KES (Kenyan Shilling)' },
    { value: 'USD', label: 'USD (US Dollar)' }
  ];

  const kpiMetrics = [
    {
      title: 'Collection Rate',
      value: '89.2%',
      change: '+2.4%',
      changeType: 'positive',
      icon: 'TrendingUp',
      subtitle: 'Monthly average'
    },
    {
      title: 'Recovery Amount',
      value: 'KES 156.8M',
      change: '+8.1%',
      changeType: 'positive',
      icon: 'DollarSign',
      subtitle: 'This month'
    },
    {
      title: 'Customer Satisfaction',
      value: '4.2/5.0',
      change: '+0.3',
      changeType: 'positive',
      icon: 'Heart',
      subtitle: 'Average rating'
    },
    {
      title: 'Operational Cost',
      value: 'KES 12.4M',
      change: '-5.2%',
      changeType: 'positive',
      icon: 'PieChart',
      subtitle: 'Cost per recovery'
    },
    {
      title: 'Active Cases',
      value: '24,847',
      change: '-3.1%',
      changeType: 'positive',
      icon: 'FileText',
      subtitle: 'In collection queue'
    },
    {
      title: 'Success Rate',
      value: '73.5%',
      change: '+1.8%',
      changeType: 'positive',
      icon: 'Target',
      subtitle: 'First contact resolution'
    },
    {
      title: 'Avg Recovery Time',
      value: '18.2 days',
      change: '-2.1 days',
      changeType: 'positive',
      icon: 'Clock',
      subtitle: 'Time to payment'
    },
    {
      title: 'Risk Score',
      value: '2.8/10',
      change: '-0.4',
      changeType: 'positive',
      icon: 'Shield',
      subtitle: 'Portfolio risk level'
    },
    {
      title: 'Payment Plans',
      value: '3,247',
      change: '+12.3%',
      changeType: 'positive',
      icon: 'CreditCard',
      subtitle: 'Active arrangements'
    },
    {
      title: 'Compliance Score',
      value: '98.7%',
      change: '+0.2%',
      changeType: 'positive',
      icon: 'CheckCircle',
      subtitle: 'Regulatory adherence'
    },
    {
      title: 'Agent Productivity',
      value: '142 cases/day',
      change: '+8.4%',
      changeType: 'positive',
      icon: 'Users',
      subtitle: 'Per agent average'
    },
    {
      title: 'ROI',
      value: '340%',
      change: '+15.2%',
      changeType: 'positive',
      icon: 'BarChart3',
      subtitle: 'Return on investment'
    }
  ];

  const handleExport = async (type) => {
    setIsExporting(true);
    // Simulate export process
    setTimeout(() => {
      setIsExporting(false);
      // In real implementation, trigger download
      console.log(`Exporting ${type} report...`);
    }, 2000);
  };

  const handleFiltersChange = (filters) => {
    console.log('Filters changed:', filters);
    // In real implementation, update dashboard data based on filters
  };

  const handleMetricClick = (metric) => {
    console.log('Metric clicked:', metric);
    // In real implementation, navigate to detailed view
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed Header */}
      <div className="z-40 bg-background border-b border-border shadow-soft">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Executive Analytics Dashboard</h1>
              <p className="text-sm text-muted-foreground">
                Strategic insights and performance metrics • Last updated: {lastUpdated?.toLocaleTimeString()}
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <Select
                options={dateRangeOptions}
                value={dateRange}
                onChange={setDateRange}
                className="w-40"
              />
              
              <Select
                options={currencyOptions}
                value={currency}
                onChange={setCurrency}
                className="w-48"
              />
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  iconName="FileText"
                  iconPosition="left"
                  loading={isExporting}
                  onClick={() => handleExport('pdf')}
                >
                  Export PDF
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Download"
                  iconPosition="left"
                  loading={isExporting}
                  onClick={() => handleExport('excel')}
                >
                  Export Excel
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="px-6 py-6 space-y-6">
        {/* Smart Filters */}
        <FilterToolbar onFiltersChange={handleFiltersChange} />

        {/* KPI Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {kpiMetrics?.map((metric, index) => (
            <MetricCard
              key={index}
              title={metric?.title}
              value={metric?.value}
              change={metric?.change}
              changeType={metric?.changeType}
              icon={metric?.icon}
              subtitle={metric?.subtitle}
              trend={true}
              onClick={() => handleMetricClick(metric)}
            />
          ))}
        </div>

        {/* Main Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CollectionHeatmap />
          <PredictiveChart />
        </div>

        {/* Secondary Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <AlertPanel />
          </div>
          <div>
            <IntegrationStatus />
          </div>
        </div>

        {/* Keyboard Shortcuts Info */}
        <div className="bg-muted/30 border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Keyboard" size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Keyboard Shortcuts</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-muted-foreground">
            <div><kbd className="px-1 py-0.5 bg-muted rounded">Ctrl+E</kbd> Export</div>
            <div><kbd className="px-1 py-0.5 bg-muted rounded">Ctrl+F</kbd> Filter</div>
            <div><kbd className="px-1 py-0.5 bg-muted rounded">Ctrl+R</kbd> Refresh</div>
            <div><kbd className="px-1 py-0.5 bg-muted rounded">Ctrl+D</kbd> Dashboard</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExecutiveAnalyticsDashboard;