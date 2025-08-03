import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const BulkAssessmentModal = ({ isOpen, onClose, onAssess }) => {
  const [selectedCriteria, setSelectedCriteria] = useState([]);
  const [riskThreshold, setRiskThreshold] = useState('60');
  const [maxRecords, setMaxRecords] = useState('500');
  const [assessmentType, setAssessmentType] = useState('risk_score');
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState(null);

  const criteriaOptions = [
    { id: 'overdue_amount', label: 'Outstanding Amount > KES 10,000', checked: false },
    { id: 'days_overdue', label: 'Days Overdue > 30', checked: false },
    { id: 'payment_history', label: 'Poor Payment History (< 50% success)', checked: false },
    { id: 'communication_failure', label: 'Communication Failure Rate > 70%', checked: false },
    { id: 'service_usage', label: 'Declining Service Usage', checked: false },
    { id: 'demographic_risk', label: 'High-Risk Demographics', checked: false }
  ];

  const assessmentTypeOptions = [
    { value: 'risk_score', label: 'Risk Score Assessment' },
    { value: 'payment_prediction', label: 'Payment Likelihood Prediction' },
    { value: 'churn_analysis', label: 'Churn Risk Analysis' },
    { value: 'collection_strategy', label: 'Optimal Collection Strategy' }
  ];

  const thresholdOptions = [
    { value: '40', label: 'Low Risk (40+)' },
    { value: '60', label: 'Medium Risk (60+)' },
    { value: '80', label: 'High Risk (80+)' },
    { value: '90', label: 'Critical Risk (90+)' }
  ];

  const handleCriteriaChange = (criteriaId, checked) => {
    if (checked) {
      setSelectedCriteria(prev => [...prev, criteriaId]);
    } else {
      setSelectedCriteria(prev => prev?.filter(id => id !== criteriaId));
    }
  };

  const handleStartAssessment = async () => {
    setIsProcessing(true);
    
    // Simulate bulk assessment process
    setTimeout(() => {
      const mockResults = {
        totalProcessed: Math.min(parseInt(maxRecords), 500),
        highRisk: Math.floor(Math.random() * 50) + 20,
        mediumRisk: Math.floor(Math.random() * 100) + 50,
        lowRisk: Math.floor(Math.random() * 200) + 100,
        processingTime: '2.3 seconds',
        recommendations: [
          'Immediate attention required for 23 critical risk customers',
          'Payment plan offers recommended for 67 medium risk customers',
          'Automated SMS reminders scheduled for 156 customers'
        ]
      };
      
      setResults(mockResults);
      setIsProcessing(false);
    }, 3000);
  };

  const handleExportResults = () => {
    // Simulate export functionality
    console.log('Exporting bulk assessment results...');
  };

  const handleReset = () => {
    setSelectedCriteria([]);
    setRiskThreshold('60');
    setMaxRecords('500');
    setAssessmentType('risk_score');
    setResults(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg shadow-medium w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Icon name="Users" size={20} className="text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Bulk Risk Assessment</h2>
              <p className="text-sm text-muted-foreground">Assess multiple customers simultaneously</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} iconName="X" />
        </div>

        <div className="p-6">
          {!results ? (
            <div className="space-y-6">
              {/* Assessment Configuration */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-foreground">Assessment Parameters</h3>
                  
                  <Select
                    label="Assessment Type"
                    options={assessmentTypeOptions}
                    value={assessmentType}
                    onChange={setAssessmentType}
                  />

                  <Select
                    label="Risk Threshold"
                    options={thresholdOptions}
                    value={riskThreshold}
                    onChange={setRiskThreshold}
                  />

                  <Input
                    label="Maximum Records"
                    type="number"
                    value={maxRecords}
                    onChange={(e) => setMaxRecords(e?.target?.value)}
                    placeholder="Enter max records (up to 500)"
                    min="1"
                    max="500"
                  />
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-foreground">Selection Criteria</h3>
                  <p className="text-sm text-muted-foreground">Choose criteria to filter customers for assessment</p>
                  
                  <div className="space-y-3">
                    {criteriaOptions?.map((criteria) => (
                      <Checkbox
                        key={criteria?.id}
                        label={criteria?.label}
                        checked={selectedCriteria?.includes(criteria?.id)}
                        onChange={(e) => handleCriteriaChange(criteria?.id, e?.target?.checked)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Preview */}
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-medium text-foreground mb-2">Assessment Preview</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Assessment Type:</span>
                    <div className="font-medium text-foreground">
                      {assessmentTypeOptions?.find(opt => opt?.value === assessmentType)?.label}
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Risk Threshold:</span>
                    <div className="font-medium text-foreground">
                      {thresholdOptions?.find(opt => opt?.value === riskThreshold)?.label}
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Max Records:</span>
                    <div className="font-medium text-foreground">{maxRecords} customers</div>
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-muted-foreground">Selected Criteria:</span>
                  <div className="font-medium text-foreground">
                    {selectedCriteria?.length > 0 
                      ? `${selectedCriteria?.length} criteria selected`
                      : 'All customers (no filters applied)'
                    }
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <Button variant="outline" onClick={handleReset} iconName="RotateCcw" iconPosition="left">
                  Reset
                </Button>
                <div className="flex space-x-3">
                  <Button variant="outline" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button
                    variant="default"
                    onClick={handleStartAssessment}
                    loading={isProcessing}
                    iconName="Play"
                    iconPosition="left"
                    disabled={selectedCriteria?.length === 0 && assessmentType === 'risk_score'}
                  >
                    {isProcessing ? 'Processing...' : 'Start Assessment'}
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            /* Results Display */
            (<div className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="CheckCircle" size={32} className="text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Assessment Complete</h3>
                <p className="text-muted-foreground">
                  Processed {results?.totalProcessed} customers in {results?.processingTime}
                </p>
              </div>
              {/* Results Summary */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-red-600">{results?.highRisk}</div>
                  <div className="text-sm text-red-800">Critical Risk</div>
                </div>
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600">{results?.mediumRisk}</div>
                  <div className="text-sm text-orange-800">High Risk</div>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-yellow-600">{results?.lowRisk}</div>
                  <div className="text-sm text-yellow-800">Medium Risk</div>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {results?.totalProcessed - results?.highRisk - results?.mediumRisk - results?.lowRisk}
                  </div>
                  <div className="text-sm text-green-800">Low Risk</div>
                </div>
              </div>
              {/* AI Recommendations */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-3 flex items-center space-x-2">
                  <Icon name="Brain" size={16} />
                  <span>AI Recommendations</span>
                </h4>
                <ul className="space-y-2">
                  {results?.recommendations?.map((rec, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-blue-800">
                      <Icon name="ArrowRight" size={14} className="mt-0.5 flex-shrink-0" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <Button
                  variant="outline"
                  onClick={() => setResults(null)}
                  iconName="ArrowLeft"
                  iconPosition="left"
                >
                  New Assessment
                </Button>
                <div className="flex space-x-3">
                  <Button
                    variant="outline"
                    onClick={handleExportResults}
                    iconName="Download"
                    iconPosition="left"
                  >
                    Export Results
                  </Button>
                  <Button
                    variant="default"
                    onClick={() => {
                      onAssess(results);
                      onClose();
                    }}
                    iconName="Users"
                    iconPosition="left"
                  >
                    View Customers
                  </Button>
                </div>
              </div>
            </div>)
          )}
        </div>
      </div>
    </div>
  );
};

export default BulkAssessmentModal;