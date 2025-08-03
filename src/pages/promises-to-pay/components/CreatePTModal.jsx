import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const CreatePTModal = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    customerId: '',
    customerName: '',
    customerPhone: '',
    accountNumber: '',
    outstandingAmount: '',
    promisedAmount: '',
    promiseDate: '',
    createdBy: '',
    notes: '',
    paymentMethod: 'M-Pesa',
    priority: 'medium'
  });
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCustomerSearch, setShowCustomerSearch] = useState(false);

  const priorityOptions = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'critical', label: 'Critical' }
  ];

  const paymentMethodOptions = [
    { value: 'M-Pesa', label: 'M-Pesa' },
    { value: 'Bank Transfer', label: 'Bank Transfer' },
    { value: 'Cash', label: 'Cash' },
    { value: 'Cheque', label: 'Cheque' }
  ];

  // Fetch customers for selection
  const fetchCustomers = async (query = '') => {
    try {
      const response = await fetch(`http://localhost:3002/api/customers?limit=20`);
      const result = await response.json();
      if (result.success) {
        setCustomers(result.data);
      }
    } catch (error) {
      console.error('Error fetching customers:', error);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCustomerSelect = (customer) => {
    setFormData(prev => ({
      ...prev,
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      accountNumber: customer.accountNumber,
      outstandingAmount: customer.outstandingAmount
    }));
    setShowCustomerSearch(false);
    setSearchQuery('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate required fields
    const requiredFields = ['customerId', 'promisedAmount', 'promiseDate', 'createdBy'];
    const missingFields = requiredFields.filter(field => !formData[field]);

    if (missingFields.length > 0) {
      alert(`Please fill in all required fields: ${missingFields.join(', ')}`);
      setLoading(false);
      return;
    }

    // Validate amounts
    if (parseFloat(formData.promisedAmount) <= 0) {
      alert('Promised amount must be greater than 0');
      setLoading(false);
      return;
    }

    if (parseFloat(formData.promisedAmount) > parseFloat(formData.outstandingAmount)) {
      alert('Promised amount cannot exceed outstanding amount');
      setLoading(false);
      return;
    }

    // Validate date
    const promiseDate = new Date(formData.promiseDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (promiseDate < today) {
      alert('Promise date cannot be in the past');
      setLoading(false);
      return;
    }

    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Error creating PTP:', error);
      alert('Error creating Promise to Pay. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.phone.includes(searchQuery) ||
    customer.accountNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-card border border-border rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Create New Promise to Pay</h2>
          <Button
            variant="outline"
            size="sm"
            iconName="X"
            onClick={onClose}
          />
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Customer Selection */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Customer *
            </label>
            {formData.customerId ? (
              <div className="bg-muted/30 border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-foreground">{formData.customerName}</div>
                    <div className="text-sm text-muted-foreground">{formData.customerPhone}</div>
                    <div className="text-sm text-muted-foreground">{formData.accountNumber}</div>
                    <div className="text-sm text-muted-foreground">
                      Outstanding: KES {parseFloat(formData.outstandingAmount).toLocaleString()}
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    iconName="Edit"
                    onClick={() => {
                      setFormData(prev => ({
                        ...prev,
                        customerId: '',
                        customerName: '',
                        customerPhone: '',
                        accountNumber: '',
                        outstandingAmount: ''
                      }));
                      setShowCustomerSearch(true);
                    }}
                  />
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Input
                    type="text"
                    placeholder="Search customers by name, phone, or account..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    iconName="Search"
                    onClick={() => setShowCustomerSearch(true)}
                  />
                </div>
                
                {(showCustomerSearch || searchQuery) && (
                  <div className="border border-border rounded-lg max-h-48 overflow-y-auto">
                    {filteredCustomers.map((customer) => (
                      <button
                        key={customer.id}
                        type="button"
                        className="w-full text-left p-3 hover:bg-muted/30 border-b border-border last:border-b-0"
                        onClick={() => handleCustomerSelect(customer)}
                      >
                        <div className="font-medium text-foreground">{customer.name}</div>
                        <div className="text-sm text-muted-foreground">{customer.phone}</div>
                        <div className="text-sm text-muted-foreground">
                          {customer.accountNumber} • Outstanding: KES {customer.outstandingAmount.toLocaleString()}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Promise Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Promised Amount (KES) *
              </label>
              <Input
                type="number"
                step="0.01"
                min="0"
                value={formData.promisedAmount}
                onChange={(e) => handleInputChange('promisedAmount', e.target.value)}
                placeholder="0.00"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Promise Date *
              </label>
              <Input
                type="date"
                value={formData.promiseDate}
                onChange={(e) => handleInputChange('promiseDate', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Priority
              </label>
              <Select
                options={priorityOptions}
                value={formData.priority}
                onChange={(value) => handleInputChange('priority', value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Payment Method
              </label>
              <Select
                options={paymentMethodOptions}
                value={formData.paymentMethod}
                onChange={(value) => handleInputChange('paymentMethod', value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Created By (Agent Name) *
            </label>
            <Input
              type="text"
              value={formData.createdBy}
              onChange={(e) => handleInputChange('createdBy', e.target.value)}
              placeholder="Agent name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Notes
            </label>
            <textarea
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              rows="3"
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              placeholder="Additional notes about the promise..."
            />
          </div>

          {/* Modal Footer */}
          <div className="flex items-center justify-end space-x-4 pt-4 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="default"
              loading={loading}
              iconName="Plus"
              iconPosition="left"
            >
              Create Promise
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePTModal;

