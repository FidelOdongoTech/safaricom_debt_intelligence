import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PredictiveChart = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('90');
  const [chartType, setChartType] = useState('recovery');

  const recoveryData = [
    { month: 'Aug 2024', actual: 85.2, predicted: null, confidence: null },
    { month: 'Sep 2024', actual: 87.1, predicted: null, confidence: null },
    { month: 'Oct 2024', actual: 89.3, predicted: null, confidence: null },
    { month: 'Nov 2024', actual: null, predicted: 91.2, confidence: 3.2 },
    { month: 'Dec 2024', actual: null, predicted: 93.1, confidence: 4.1 },
    { month: 'Jan 2025', actual: null, predicted: 94.8, confidence: 5.3 }
  ];

  const revenueData = [
    { month: 'Aug 2024', actual: 156.8, predicted: null, confidence: null },
    { month: 'Sep 2024', actual: 162.3, predicted: null, confidence: null },
    { month: 'Oct 2024', actual: 158.9, predicted: null, confidence: null },
    { month: 'Nov 2024', actual: null, predicted: 165.2, confidence: 8.4 },
    { month: 'Dec 2024', actual: null, predicted: 171.6, confidence: 12.1 },
    { month: 'Jan 2025', actual: null, predicted: 178.3, confidence: 15.7 }
  ];

  const getCurrentData = () => {
    return chartType === 'recovery' ? recoveryData : revenueData;
  };

  const getYAxisLabel = () => {
    return chartType === 'recovery' ? 'Recovery Rate (%)' : 'Revenue (KES M)';
  };

  const timeframeOptions = [
    { value: '30', label: '30 Days' },
    { value: '60', label: '60 Days' },
    { value: '90', label: '90 Days' }
  ];

  const chartOptions = [
    { value: 'recovery', label: 'Recovery Rate', icon: 'TrendingUp' },
    { value: 'revenue', label: 'Revenue', icon: 'DollarSign' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Predictive Analytics</h3>
          <p className="text-sm text-muted-foreground">AI-powered forecasting with confidence intervals</p>
        </div>
        <div className="flex items-center space-x-2">
          {chartOptions?.map((option) => (
            <Button
              key={option?.value}
              variant={chartType === option?.value ? 'default' : 'outline'}
              size="sm"
              iconName={option?.icon}
              iconPosition="left"
              onClick={() => setChartType(option?.value)}
            >
              {option?.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span className="text-xs text-muted-foreground">Actual</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-warning rounded-full"></div>
            <span className="text-xs text-muted-foreground">Predicted</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-muted rounded-full"></div>
            <span className="text-xs text-muted-foreground">Confidence Range</span>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          {timeframeOptions?.map((option) => (
            <Button
              key={option?.value}
              variant={selectedTimeframe === option?.value ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setSelectedTimeframe(option?.value)}
            >
              {option?.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={getCurrentData()}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="month" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              label={{ value: getYAxisLabel(), angle: -90, position: 'insideLeft' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'var(--color-card)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                fontSize: '12px'
              }}
            />
            <Line
              type="monotone"
              dataKey="actual"
              stroke="var(--color-primary)"
              strokeWidth={3}
              dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
              connectNulls={false}
            />
            <Line
              type="monotone"
              dataKey="predicted"
              stroke="var(--color-warning)"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: 'var(--color-warning)', strokeWidth: 2, r: 4 }}
              connectNulls={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Target" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">30-Day Forecast</span>
          </div>
          <div className="text-lg font-bold text-foreground">
            {chartType === 'recovery' ? '91.2%' : 'KES 165.2M'}
          </div>
          <div className="text-xs text-muted-foreground">±3.2% confidence</div>
        </div>
        <div className="p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Calendar" size={16} className="text-warning" />
            <span className="text-sm font-medium text-foreground">60-Day Forecast</span>
          </div>
          <div className="text-lg font-bold text-foreground">
            {chartType === 'recovery' ? '93.1%' : 'KES 171.6M'}
          </div>
          <div className="text-xs text-muted-foreground">±4.1% confidence</div>
        </div>
        <div className="p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={16} className="text-success" />
            <span className="text-sm font-medium text-foreground">90-Day Forecast</span>
          </div>
          <div className="text-lg font-bold text-foreground">
            {chartType === 'recovery' ? '94.8%' : 'KES 178.3M'}
          </div>
          <div className="text-xs text-muted-foreground">±5.3% confidence</div>
        </div>
      </div>
    </div>
  );
};

export default PredictiveChart;