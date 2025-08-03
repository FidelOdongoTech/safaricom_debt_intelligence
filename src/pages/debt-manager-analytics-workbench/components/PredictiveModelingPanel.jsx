import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';

const PredictiveModelingPanel = ({ isVisible, onToggle }) => {
  const [activeModel, setActiveModel] = useState('payment-probability');

  const paymentProbabilityData = [
    { week: 'Week 1', probability: 65, confidence: 85 },
    { week: 'Week 2', probability: 58, confidence: 82 },
    { week: 'Week 3', probability: 52, confidence: 78 },
    { week: 'Week 4', probability: 48, confidence: 75 }
  ];

  const collectionStrategyData = [
    { strategy: 'Phone Call', effectiveness: 78, cost: 25, roi: 312 },
    { strategy: 'SMS Campaign', effectiveness: 45, cost: 5, roi: 180 },
    { strategy: 'Email Notice', effectiveness: 32, cost: 2, roi: 160 },
    { strategy: 'Field Visit', effectiveness: 85, cost: 150, roi: 280 },
    { strategy: 'Payment Plan', effectiveness: 92, cost: 50, roi: 460 }
  ];

  const riskSegmentData = [
    { name: 'Critical Risk', value: 15, color: '#EF4444' },
    { name: 'High Risk', value: 28, color: '#F59E0B' },
    { name: 'Medium Risk', value: 35, color: '#64748B' },
    { name: 'Low Risk', value: 22, color: '#10B981' }
  ];

  const churnPredictionData = [
    { month: 'Aug', churnRisk: 12, retentionActions: 8 },
    { month: 'Sep', churnRisk: 15, retentionActions: 12 },
    { month: 'Oct', churnRisk: 18, retentionActions: 15 },
    { month: 'Nov', churnRisk: 14, retentionActions: 11 },
    { month: 'Dec', churnRisk: 10, retentionActions: 7 }
  ];

  const models = [
    {
      id: 'payment-probability',
      name: 'Payment Probability',
      icon: 'TrendingUp',
      description: 'Predicts likelihood of payment within next 30 days',
      accuracy: 87
    },
    {
      id: 'collection-strategy',
      name: 'Strategy Optimization',
      icon: 'Target',
      description: 'Recommends optimal collection approach by customer segment',
      accuracy: 92
    },
    {
      id: 'risk-segmentation',
      name: 'Risk Segmentation',
      icon: 'Shield',
      description: 'Categorizes customers by default risk level',
      accuracy: 89
    },
    {
      id: 'churn-prediction',
      name: 'Churn Prediction',
      icon: 'AlertTriangle',
      description: 'Identifies customers at risk of service cancellation',
      accuracy: 84
    }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0
    })?.format(amount);
  };

  if (!isVisible) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          variant="default"
          onClick={onToggle}
          iconName="Brain"
          className="shadow-lg"
        >
          AI Models
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed inset-y-0 right-0 w-96 bg-card border-l border-border shadow-xl z-50 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="Brain" size={20} className="text-primary" />
            <h2 className="text-lg font-semibold text-foreground">AI Predictive Models</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onToggle} iconName="X" />
        </div>

        {/* Model Selector */}
        <div className="grid grid-cols-2 gap-2">
          {models?.map((model) => (
            <button
              key={model.id}
              onClick={() => setActiveModel(model.id)}
              className={`p-3 rounded-md text-left transition-quick ${
                activeModel === model.id
                  ? 'bg-primary/10 border border-primary/20' :'bg-muted/30 hover:bg-muted/50 border border-transparent'
              }`}
            >
              <div className="flex items-center space-x-2 mb-1">
                <Icon 
                  name={model.icon} 
                  size={16} 
                  className={activeModel === model.id ? 'text-primary' : 'text-muted-foreground'}
                />
                <span className={`text-sm font-medium ${
                  activeModel === model.id ? 'text-primary' : 'text-foreground'
                }`}>
                  {model.name}
                </span>
              </div>
              <div className="text-xs text-muted-foreground mb-2">
                {model.description}
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-8 bg-muted rounded-full h-1">
                  <div 
                    className="h-1 bg-success rounded-full transition-all duration-300"
                    style={{ width: `${model.accuracy}%` }}
                  />
                </div>
                <span className="text-xs text-success font-medium">
                  {model.accuracy}%
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeModel === 'payment-probability' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Payment Probability Forecast</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={paymentProbabilityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="probability" 
                      stroke="var(--color-primary)" 
                      strokeWidth={2}
                      name="Payment Probability (%)"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="confidence" 
                      stroke="var(--color-success)" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Model Confidence (%)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-primary/10 p-4 rounded-md">
              <div className="flex items-start space-x-3">
                <Icon name="Lightbulb" size={20} className="text-primary mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-1">Key Insights</h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Payment probability decreases by 4-6% weekly without intervention</li>
                    <li>• Immediate action within 7 days increases success rate by 23%</li>
                    <li>• Phone contact shows highest conversion probability</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeModel === 'collection-strategy' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Strategy Effectiveness Analysis</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={collectionStrategyData} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis type="number" tick={{ fontSize: 12 }} />
                    <YAxis dataKey="strategy" type="category" tick={{ fontSize: 12 }} width={80} />
                    <Tooltip formatter={(value, name) => [
                      name === 'roi' ? formatCurrency(value) : `${value}%`,
                      name === 'effectiveness' ? 'Effectiveness' : 
                      name === 'cost' ? 'Cost (KES)' : 'ROI'
                    ]} />
                    <Bar dataKey="effectiveness" fill="var(--color-primary)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">ROI Comparison</h4>
              <div className="space-y-2">
                {collectionStrategyData?.map((strategy, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded-md">
                    <span className="text-sm text-foreground">{strategy?.strategy}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-muted-foreground">
                        {formatCurrency(strategy?.roi)} ROI
                      </span>
                      <div className="w-12 bg-muted rounded-full h-2">
                        <div 
                          className="h-2 bg-success rounded-full transition-all duration-300"
                          style={{ width: `${(strategy?.roi / 500) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeModel === 'risk-segmentation' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Risk Distribution</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={riskSegmentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {riskSegmentData?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry?.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">Risk Segments</h4>
              <div className="space-y-2">
                {riskSegmentData?.map((segment, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded-md">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: segment?.color }}
                      />
                      <span className="text-sm text-foreground">{segment?.name}</span>
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      {segment?.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeModel === 'churn-prediction' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Churn Risk Forecast</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={churnPredictionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="churnRisk" fill="var(--color-error)" name="Churn Risk" />
                    <Bar dataKey="retentionActions" fill="var(--color-success)" name="Retention Actions" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-warning/10 p-4 rounded-md">
              <div className="flex items-start space-x-3">
                <Icon name="AlertTriangle" size={20} className="text-warning mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-1">Churn Alert</h4>
                  <p className="text-xs text-muted-foreground mb-2">
                    18 high-value customers at risk of churning in October
                  </p>
                  <Button variant="outline" size="sm" className="w-full">
                    View At-Risk Customers
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Actions */}
      <div className="p-4 border-t border-border">
        <div className="space-y-2">
          <Button variant="default" size="sm" className="w-full" iconName="Play">
            Run Model Analysis
          </Button>
          <Button variant="outline" size="sm" className="w-full" iconName="Download">
            Export Predictions
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PredictiveModelingPanel;