import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const PaymentPlanBuilder = ({ customer, onPlanCreate, onPlanUpdate }) => {
  const [planData, setPlanData] = useState({
    planType: 'standard',
    totalAmount: customer?.outstandingDebt || 0,
    downPayment: 0,
    installments: 6,
    frequency: 'monthly',
    startDate: new Date()?.toISOString()?.split('T')?.[0],
    interestRate: 0,
    notes: ''
  });

  const [calculatedPlan, setCalculatedPlan] = useState(null);
  const [aiRecommendations, setAiRecommendations] = useState([]);

  useEffect(() => {
    if (customer) {
      const recommendations = generateAIRecommendations(customer);
      setAiRecommendations(recommendations);
      
      // Auto-select best recommendation
      if (recommendations?.length > 0) {
        const bestPlan = recommendations?.[0];
        setPlanData(prev => ({
          ...prev,
          totalAmount: customer?.outstandingDebt,
          installments: bestPlan?.installments,
          downPayment: bestPlan?.downPayment,
          frequency: bestPlan?.frequency
        }));
      }
    }
  }, [customer]);

  useEffect(() => {
    calculatePlan();
  }, [planData]);

  const generateAIRecommendations = (customer) => {
    const affordabilityRatio = customer?.monthlyIncome > 0 ? (customer?.outstandingDebt / customer?.monthlyIncome) : 0;
    
    const recommendations = [];
    
    if (customer?.affordabilityScore >= 70) {
      recommendations?.push({
        id: 'aggressive',
        name: 'Aggressive Recovery',
        installments: 3,
        downPayment: Math.round(customer?.outstandingDebt * 0.3),
        frequency: 'monthly',
        successProbability: 85,
        description: 'Fast recovery with higher monthly payments'
      });
    }
    
    recommendations?.push({
      id: 'standard',
      name: 'Standard Plan',
      installments: 6,
      downPayment: Math.round(customer?.outstandingDebt * 0.2),
      frequency: 'monthly',
      successProbability: customer?.affordabilityScore >= 50 ? 75 : 60,
      description: 'Balanced approach with moderate payments'
    });
    
    if (customer?.affordabilityScore < 60) {
      recommendations?.push({
        id: 'extended',
        name: 'Extended Plan',
        installments: 12,
        downPayment: Math.round(customer?.outstandingDebt * 0.1),
        frequency: 'monthly',
        successProbability: 70,
        description: 'Lower monthly payments over longer period'
      });
    }
    
    return recommendations?.sort((a, b) => b?.successProbability - a?.successProbability);
  };

  const calculatePlan = () => {
    const remainingAmount = planData?.totalAmount - planData?.downPayment;
    const monthlyPayment = remainingAmount / planData?.installments;
    const totalWithInterest = remainingAmount * (1 + planData?.interestRate / 100);
    const monthlyWithInterest = totalWithInterest / planData?.installments;
    
    const schedule = [];
    const startDate = new Date(planData.startDate);
    
    for (let i = 0; i < planData?.installments; i++) {
      const dueDate = new Date(startDate);
      if (planData?.frequency === 'monthly') {
        dueDate?.setMonth(dueDate?.getMonth() + i);
      } else if (planData?.frequency === 'weekly') {
        dueDate?.setDate(dueDate?.getDate() + (i * 7));
      }
      
      schedule?.push({
        installmentNumber: i + 1,
        dueDate: dueDate?.toISOString()?.split('T')?.[0],
        amount: Math.round(monthlyWithInterest),
        status: 'pending'
      });
    }
    
    setCalculatedPlan({
      monthlyPayment: Math.round(monthlyPayment),
      monthlyWithInterest: Math.round(monthlyWithInterest),
      totalAmount: planData?.totalAmount,
      totalWithInterest: Math.round(planData?.downPayment + totalWithInterest),
      schedule
    });
  };

  const handleInputChange = (field, value) => {
    setPlanData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const applyRecommendation = (recommendation) => {
    setPlanData(prev => ({
      ...prev,
      installments: recommendation?.installments,
      downPayment: recommendation?.downPayment,
      frequency: recommendation?.frequency,
      planType: recommendation?.id
    }));
  };

  const handleCreatePlan = () => {
    const newPlan = {
      id: `PLAN_${Date.now()}`,
      customerId: customer?.id,
      customerName: customer?.name,
      ...planData,
      ...calculatedPlan,
      createdDate: new Date()?.toISOString()?.split('T')?.[0],
      status: 'active',
      approvalRequired: planData?.totalAmount > 50000
    };
    
    onPlanCreate(newPlan);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">Payment Plan Configuration</h2>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" iconName="Download">
            Export Template
          </Button>
          <Button variant="outline" size="sm" iconName="Upload">
            Import Plan
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* AI Recommendations */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2 mb-6">
            <Icon name="Brain" size={20} className="text-primary" />
            <h3 className="font-medium text-foreground">AI Recommendations</h3>
          </div>
          
          <div className="space-y-4">
            {aiRecommendations?.map((rec) => (
              <div 
                key={rec?.id}
                className={`p-4 border rounded-lg cursor-pointer transition-all ${
                  planData?.planType === rec?.id 
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
                onClick={() => applyRecommendation(rec)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-foreground">{rec?.name}</h4>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-success font-medium">
                      {rec?.successProbability}% Success
                    </span>
                    <Icon name="TrendingUp" size={14} className="text-success" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{rec?.description}</p>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span>{rec?.installments} installments</span>
                  <span>KES {rec?.downPayment?.toLocaleString()} down</span>
                  <span>{rec?.frequency}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Plan Configuration */}
        <div className="space-y-6">
          <h3 className="font-medium text-foreground mb-6">Plan Details</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Total Amount (KES)"
              type="number"
              value={planData?.totalAmount}
              onChange={(e) => handleInputChange("totalAmount", parseInt(e?.target?.value) || 0)}
            />
            <Input
              label="Down Payment (KES)"
              type="number"
              value={planData?.downPayment}
              onChange={(e) => handleInputChange("downPayment", parseInt(e?.target?.value) || 0)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Number of Installments"
              type="number"
              value={planData?.installments}
              onChange={(e) => handleInputChange("installments", parseInt(e?.target?.value) || 1)}
              min="1"
              max="24"
            />
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Payment Frequency</label>
              <select 
                className="w-full px-3 py-2 border border-border rounded-md bg-input"
                value={planData?.frequency}
                onChange={(e) => handleInputChange("frequency", e?.target?.value)}
              >
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Start Date"
              type="date"
              value={planData?.startDate}
              onChange={(e) => handleInputChange('startDate', e?.target?.value)}
            />
            <Input
              label="Interest Rate (%)"
              type="number"
              value={planData?.interestRate}
              onChange={(e) => handleInputChange('interestRate', parseFloat(e?.target?.value) || 0)}
              min="0"
              max="25"
              step="0.1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Notes</label>
            <textarea
              className="w-full px-3 py-2 border border-border rounded-md bg-input resize-none"
              rows="3"
              value={planData?.notes}
              onChange={(e) => handleInputChange('notes', e?.target?.value)}
              placeholder="Additional notes or special conditions..."
            />
          </div>
        </div>
      </div>
      {/* Calculated Plan Summary */}
      {calculatedPlan && (
        <div className="mt-8 p-6 bg-muted/50 rounded-lg">
          <h3 className="font-medium text-foreground mb-6">Plan Summary</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Monthly Payment</p>
              <p className="text-lg font-semibold text-foreground">KES {calculatedPlan?.monthlyWithInterest?.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Total Amount</p>
              <p className="text-lg font-semibold text-foreground">KES {calculatedPlan?.totalWithInterest?.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Duration</p>
              <p className="text-lg font-semibold text-foreground">{planData?.installments} {planData?.frequency}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Success Rate</p>
              <p className="text-lg font-semibold text-success">
                {aiRecommendations?.find(r => r?.id === planData?.planType)?.successProbability || 65}%
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="AlertCircle" size={16} />
              <span>
                {planData?.totalAmount > 50000 ? 'Requires manager approval' : 'Auto-approved within agent limits'}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                Save as Draft
              </Button>
              <Button 
                variant="default" 
                size="sm"
                iconName="Plus"
                onClick={handleCreatePlan}
              >
                Create Plan
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentPlanBuilder;