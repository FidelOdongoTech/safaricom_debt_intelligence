import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const CustomerSearchPanel = ({ onCustomerSelect, selectedCustomer }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('phone');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);

  const searchTypeOptions = [
    { value: 'phone', label: 'Phone Number' },
    { value: 'account', label: 'Account Number' },
    { value: 'name', label: 'Customer Name' },
    { value: 'id', label: 'National ID' }
  ];

  const mockCustomers = [
    {
      id: 'CUST001',
      name: 'John Kamau Mwangi',
      phone: '+254712345678',
      accountNumber: 'SAF001234567',
      nationalId: '12345678',
      riskScore: 85,
      riskLevel: 'High',
      outstandingAmount: 15750,
      lastPayment: '2025-01-15',
      status: 'Active'
    },
    {
      id: 'CUST002',
      name: 'Mary Wanjiku Njeri',
      phone: '+254723456789',
      accountNumber: 'SAF002345678',
      nationalId: '23456789',
      riskScore: 45,
      riskLevel: 'Medium',
      outstandingAmount: 8500,
      lastPayment: '2025-01-28',
      status: 'Active'
    },
    {
      id: 'CUST003',
      name: 'Peter Ochieng Otieno',
      phone: '+254734567890',
      accountNumber: 'SAF003456789',
      nationalId: '34567890',
      riskScore: 92,
      riskLevel: 'Critical',
      outstandingAmount: 25300,
      lastPayment: '2024-12-10',
      status: 'Delinquent'
    },
    {
      id: 'CUST004',
      name: 'Grace Akinyi Ouma',
      phone: '+254745678901',
      accountNumber: 'SAF004567890',
      nationalId: '45678901',
      riskScore: 25,
      riskLevel: 'Low',
      outstandingAmount: 3200,
      lastPayment: '2025-01-30',
      status: 'Active'
    },
    {
      id: 'CUST005',
      name: 'David Kipchoge Ruto',
      phone: '+254756789012',
      accountNumber: 'SAF005678901',
      nationalId: '56789012',
      riskScore: 68,
      riskLevel: 'Medium',
      outstandingAmount: 12800,
      lastPayment: '2025-01-20',
      status: 'Active'
    }
  ];

  useEffect(() => {
    const saved = localStorage.getItem('recentCustomerSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  const handleSearch = async () => {
    console.log('SEARCH LOG: handleSearch called with query:', searchQuery, 'type:', searchType);
    if (!searchQuery?.trim()) {
      console.log('SEARCH LOG: Empty query, returning');
      return;
    }

    setIsSearching(true);
    console.log('SEARCH LOG: Setting isSearching to true');
    
    try {
      const url = `http://localhost:3002/api/customers/search?query=${searchQuery}&type=${searchType}`;
      console.log('SEARCH LOG: Fetching from URL:', url);
      const response = await fetch(url);
      const data = await response.json();
      console.log('SEARCH LOG: API response:', data);
      if (data.success) {
        console.log('SEARCH LOG: Setting search results:', data.data);
        setSearchResults(data.data);
      } else {
        console.error("API Error:", data.error);
        setSearchResults([]);
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
      console.log('SEARCH LOG: Setting isSearching to false');
    }
  };

  const handleCustomerSelect = (customer) => {
    onCustomerSelect(customer);
    
    // Add to recent searches
    const updated = [customer, ...recentSearches?.filter(c => c?.id !== customer?.id)]?.slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recentCustomerSearches', JSON.stringify(updated));
    
    setSearchResults([]);
    setSearchQuery('');
  };

  const getRiskColor = (level) => {
    switch (level) {
      case 'Critical': return 'text-red-600 bg-red-50';
      case 'High': return 'text-orange-600 bg-orange-50';
      case 'Medium': return 'text-yellow-600 bg-yellow-50';
      case 'Low': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground flex items-center space-x-2">
          <Icon name="Search" size={20} />
          <span>Customer Search</span>
        </h2>
        {selectedCustomer && (
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="User" size={16} />
            <span>Selected: {selectedCustomer?.name}</span>
          </div>
        )}
      </div>
      {/* Search Form */}
      <div className="space-y-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select
            label="Search Type"
            options={searchTypeOptions}
            value={searchType}
            onChange={setSearchType}
            className="md:col-span-1"
          />
          <div className="md:col-span-2">
            <Input
              label="Search Query"
              type="text"
              placeholder={`Enter ${searchTypeOptions?.find(opt => opt?.value === searchType)?.label?.toLowerCase()}`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              onKeyPress={handleKeyPress}
            />
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Button
            variant="default"
            onClick={handleSearch}
            loading={isSearching}
            iconName="Search"
            iconPosition="left"
            disabled={!searchQuery?.trim()}
          >
            Search Customer
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setSearchQuery('');
              setSearchResults([]);
            }}
            iconName="X"
            iconPosition="left"
          >
            Clear
          </Button>
        </div>
      </div>
      {/* Search Results */}
      {searchResults?.length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm font-medium text-foreground mb-3">Search Results ({searchResults?.length})</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {searchResults?.map((customer) => (
              <div
                key={customer?.id}
                className="p-3 border border-border rounded-md hover:bg-muted cursor-pointer transition-quick"
                onClick={() => handleCustomerSelect(customer)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-medium text-foreground">{customer?.name}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(customer?.riskLevel)}`}>
                        {customer?.riskLevel} Risk
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 mt-1 text-sm text-muted-foreground">
                      <span>{customer?.phone}</span>
                      <span>{customer?.accountNumber}</span>
                      <span>KES {customer?.outstandingAmount?.toLocaleString()}</span>
                    </div>
                  </div>
                  <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Recent Searches */}
      {recentSearches?.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-foreground mb-3 flex items-center space-x-2">
            <Icon name="Clock" size={16} />
            <span>Recent Searches</span>
          </h3>
          <div className="space-y-2">
            {recentSearches?.map((customer) => (
              <div
                key={customer?.id}
                className="p-2 border border-border rounded-md hover:bg-muted cursor-pointer transition-quick"
                onClick={() => handleCustomerSelect(customer)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-medium text-foreground">{customer?.name}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(customer?.riskLevel)}`}>
                      {customer?.riskScore}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">{customer?.phone}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Quick Actions */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex flex-wrap gap-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="Users"
            iconPosition="left"
            onClick={() => {
              // Bulk assessment mode
              console.log('Bulk assessment mode');
            }}
          >
            Bulk Assessment
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Filter"
            iconPosition="left"
            onClick={() => {
              // Advanced filters
              console.log('Advanced filters');
            }}
          >
            Advanced Filters
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Download"
            iconPosition="left"
            onClick={() => {
              // Export functionality
              console.log('Export data');
            }}
          >
            Export
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CustomerSearchPanel;