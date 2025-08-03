const express = require('express');
const app = express();
const PORT = 3002;

// Enable CORS for all routes
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

app.use(express.json());

// Mock customer data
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
    status: 'Active',
    email: 'john.kamau@email.com',
    address: 'Nairobi, Kenya',
    joinDate: '2023-03-15',
    paymentHistory: [
      { date: '2025-01-15', amount: 2500, status: 'Completed' },
      { date: '2024-12-15', amount: 2500, status: 'Completed' },
      { date: '2024-11-15', amount: 2500, status: 'Late' }
    ]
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
    status: 'Active',
    email: 'mary.wanjiku@email.com',
    address: 'Mombasa, Kenya',
    joinDate: '2023-06-20',
    paymentHistory: [
      { date: '2025-01-28', amount: 1500, status: 'Completed' },
      { date: '2024-12-28', amount: 1500, status: 'Completed' },
      { date: '2024-11-28', amount: 1500, status: 'Completed' }
    ]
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
    status: 'Delinquent',
    email: 'peter.ochieng@email.com',
    address: 'Kisumu, Kenya',
    joinDate: '2022-11-10',
    paymentHistory: [
      { date: '2024-12-10', amount: 3000, status: 'Completed' },
      { date: '2024-11-10', amount: 0, status: 'Missed' },
      { date: '2024-10-10', amount: 1500, status: 'Late' }
    ]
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
    status: 'Active',
    email: 'grace.akinyi@email.com',
    address: 'Eldoret, Kenya',
    joinDate: '2024-01-05',
    paymentHistory: [
      { date: '2025-01-30', amount: 800, status: 'Completed' },
      { date: '2024-12-30', amount: 800, status: 'Completed' },
      { date: '2024-11-30', amount: 800, status: 'Completed' }
    ]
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
    status: 'Active',
    email: 'david.kipchoge@email.com',
    address: 'Nakuru, Kenya',
    joinDate: '2023-08-12',
    paymentHistory: [
      { date: '2025-01-20', amount: 2000, status: 'Completed' },
      { date: '2024-12-20', amount: 2000, status: 'Late' },
      { date: '2024-11-20', amount: 2000, status: 'Completed' }
    ]
  },
  {
    id: 'CUST006',
    name: 'Sarah Nyambura Kariuki',
    phone: '+254767890123',
    accountNumber: 'SAF006789012',
    nationalId: '67890123',
    riskScore: 78,
    riskLevel: 'High',
    outstandingAmount: 18900,
    lastPayment: '2025-01-10',
    status: 'Active',
    email: 'sarah.nyambura@email.com',
    address: 'Thika, Kenya',
    joinDate: '2023-02-28',
    paymentHistory: [
      { date: '2025-01-10', amount: 2200, status: 'Completed' },
      { date: '2024-12-10', amount: 0, status: 'Missed' },
      { date: '2024-11-10', amount: 2200, status: 'Late' }
    ]
  },
  {
    id: 'CUST007',
    name: 'James Mwangi Kiprotich',
    phone: '+254778901234',
    accountNumber: 'SAF007890123',
    nationalId: '78901234',
    riskScore: 35,
    riskLevel: 'Low',
    outstandingAmount: 5600,
    lastPayment: '2025-01-31',
    status: 'Active',
    email: 'james.mwangi@email.com',
    address: 'Machakos, Kenya',
    joinDate: '2024-05-15',
    paymentHistory: [
      { date: '2025-01-31', amount: 1200, status: 'Completed' },
      { date: '2024-12-31', amount: 1200, status: 'Completed' },
      { date: '2024-11-31', amount: 1200, status: 'Completed' }
    ]
  },
  {
    id: 'CUST008',
    name: 'Alice Wanjiru Maina',
    phone: '+254789012345',
    accountNumber: 'SAF008901234',
    nationalId: '89012345',
    riskScore: 55,
    riskLevel: 'Medium',
    outstandingAmount: 9750,
    lastPayment: '2025-01-25',
    status: 'Active',
    email: 'alice.wanjiru@email.com',
    address: 'Nyeri, Kenya',
    joinDate: '2023-09-08',
    paymentHistory: [
      { date: '2025-01-25', amount: 1800, status: 'Completed' },
      { date: '2024-12-25', amount: 1800, status: 'Completed' },
      { date: '2024-11-25', amount: 1800, status: 'Late' }
    ]
  }
];

// Customer search endpoint
app.get('/api/customers/search', (req, res) => {
  const { query, type } = req.query;
  
  if (!query || !type) {
    return res.status(400).json({ 
      error: 'Missing required parameters: query and type' 
    });
  }

  // Simulate network delay
  setTimeout(() => {
    const searchQuery = query.toLowerCase().trim();
    const results = mockCustomers.filter(customer => {
      switch (type) {
        case 'phone':
          // Handle phone number search more flexibly
          const customerPhone = customer.phone.toLowerCase().replace(/[\s\-\+]/g, '');
          const queryPhone = searchQuery.replace(/[\s\-\+]/g, '');
          return customerPhone.includes(queryPhone) || customer.phone.toLowerCase().includes(searchQuery);
        case 'account':
          return customer.accountNumber.toLowerCase().includes(searchQuery);
        case 'name':
          return customer.name.toLowerCase().includes(searchQuery);
        case 'id':
          return customer.nationalId.includes(searchQuery);
        default:
          return false;
      }
    });

    res.json({
      success: true,
      data: results,
      total: results.length,
      query: query,
      type: type
    });
  }, 500); // 500ms delay to simulate real API
});

// Get customer by ID
app.get('/api/customers/:id', (req, res) => {
  const { id } = req.params;
  const customer = mockCustomers.find(c => c.id === id);
  
  if (!customer) {
    return res.status(404).json({ 
      error: 'Customer not found' 
    });
  }

  res.json({
    success: true,
    data: customer
  });
});

// Get all customers (with pagination)
app.get('/api/customers', (req, res) => {
  const { page = 1, limit = 10, status, riskLevel } = req.query;
  let filteredCustomers = [...mockCustomers];

  // Filter by status
  if (status) {
    filteredCustomers = filteredCustomers.filter(c => 
      c.status.toLowerCase() === status.toLowerCase()
    );
  }

  // Filter by risk level
  if (riskLevel) {
    filteredCustomers = filteredCustomers.filter(c => 
      c.riskLevel.toLowerCase() === riskLevel.toLowerCase()
    );
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedCustomers = filteredCustomers.slice(startIndex, endIndex);

  res.json({
    success: true,
    data: paginatedCustomers,
    pagination: {
      current: parseInt(page),
      total: Math.ceil(filteredCustomers.length / limit),
      count: paginatedCustomers.length,
      totalRecords: filteredCustomers.length
    }
  });
});

// Executive Dashboard Data
const executiveDashboardData = {
  kpiMetrics: {
    collectionRate: { value: 89.2, change: 2.4, unit: '%' },
    recoveryAmount: { value: 156.8, change: 8.1, unit: 'M', currency: 'KES' },
    customerSatisfaction: { value: 4.2, change: 0.3, unit: '/5.0' },
    operationalCost: { value: 12.4, change: -5.2, unit: 'M', currency: 'KES' },
    activeCases: { value: 24847, change: -3.1, unit: '' },
    successRate: { value: 73.5, change: 1.8, unit: '%' },
    avgRecoveryTime: { value: 18.2, change: -2.1, unit: 'days' },
    riskScore: { value: 2.8, change: -0.4, unit: '/10' },
    paymentPlans: { value: 3247, change: 12.3, unit: '' },
    complianceScore: { value: 98.7, change: 0.2, unit: '%' },
    agentProductivity: { value: 142, change: 8.4, unit: 'cases/day' },
    roi: { value: 340, change: 15.2, unit: '%' }
  },
  regionalData: [
    { region: 'Nairobi', collectionRate: 92, recoveryAmount: 45.2, status: 'excellent' },
    { region: 'Mombasa', collectionRate: 87, recoveryAmount: 32.1, status: 'good' },
    { region: 'Kisumu', collectionRate: 78, recoveryAmount: 18.7, status: 'average' },
    { region: 'Nakuru', collectionRate: 85, recoveryAmount: 24.3, status: 'good' },
    { region: 'Eldoret', collectionRate: 72, recoveryAmount: 15.9, status: 'poor' },
    { region: 'Thika', collectionRate: 89, recoveryAmount: 28.4, status: 'good' },
    { region: 'Meru', collectionRate: 65, recoveryAmount: 12.1, status: 'poor' },
    { region: 'Nyeri', collectionRate: 81, recoveryAmount: 19.8, status: 'average' }
  ],
  predictiveData: {
    forecast30Days: { recoveryRate: 91.2, confidence: 3.2, revenue: 168.5 },
    forecast60Days: { recoveryRate: 93.1, confidence: 4.1, revenue: 175.2 },
    forecast90Days: { recoveryRate: 94.8, confidence: 5.3, revenue: 182.7 }
  },
  alerts: [
    {
      id: 1,
      type: 'warning',
      title: 'High-Risk Customer Segment Alert',
      message: 'Premium tier customers showing 23% increase in payment delays over last 7 days',
      timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
      priority: 'high'
    },
    {
      id: 2,
      type: 'error',
      title: 'Regional Performance Decline',
      message: 'Meru region collection rate dropped to 65%, below 70% threshold',
      timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      priority: 'high'
    },
    {
      id: 3,
      type: 'success',
      title: 'System Integration Update',
      message: 'M-Pesa API integration completed successfully. Real-time payment tracking now active',
      timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
      priority: 'medium'
    },
    {
      id: 4,
      type: 'info',
      title: 'Monthly Target Achieved',
      message: 'Nairobi region exceeded monthly collection target by 12%',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      priority: 'low'
    }
  ],
  integrationStatus: {
    mpesa: { status: 'connected', lastSync: new Date(Date.now() - 2 * 60 * 1000).toISOString(), uptime: 99.8 },
    crm: { status: 'connected', lastSync: new Date(Date.now() - 5 * 60 * 1000).toISOString(), uptime: 99.9 },
    billing: { status: 'warning', lastSync: new Date(Date.now() - 15 * 60 * 1000).toISOString(), uptime: 98.2 },
    sms: { status: 'connected', lastSync: new Date(Date.now() - 1 * 60 * 1000).toISOString(), uptime: 99.5 }
  },
  historicalData: {
    collectionRates: [
      { date: '2025-01-01', actual: 87.5, predicted: 88.2 },
      { date: '2025-01-02', actual: 88.1, predicted: 88.5 },
      { date: '2025-01-03', actual: 89.2, predicted: 89.0 },
      { date: '2025-01-04', actual: 88.7, predicted: 88.8 },
      { date: '2025-01-05', actual: 89.5, predicted: 89.3 },
      { date: '2025-01-06', actual: 90.1, predicted: 89.8 },
      { date: '2025-01-07', actual: 89.8, predicted: 90.0 }
    ],
    revenue: [
      { date: '2025-01-01', actual: 145.2, predicted: 148.0 },
      { date: '2025-01-02', actual: 152.1, predicted: 151.5 },
      { date: '2025-01-03', actual: 156.8, predicted: 155.2 },
      { date: '2025-01-04', actual: 154.3, predicted: 156.0 },
      { date: '2025-01-05', actual: 158.7, predicted: 157.8 },
      { date: '2025-01-06', actual: 161.2, predicted: 160.5 },
      { date: '2025-01-07', actual: 159.8, predicted: 161.0 }
    ]
  }
};

// Executive Dashboard endpoints
app.get('/api/dashboard/metrics', (req, res) => {
  res.json({
    success: true,
    data: executiveDashboardData.kpiMetrics,
    timestamp: new Date().toISOString()
  });
});

app.get('/api/dashboard/regional', (req, res) => {
  res.json({
    success: true,
    data: executiveDashboardData.regionalData,
    timestamp: new Date().toISOString()
  });
});

app.get('/api/dashboard/predictions', (req, res) => {
  res.json({
    success: true,
    data: executiveDashboardData.predictiveData,
    timestamp: new Date().toISOString()
  });
});

app.get('/api/dashboard/alerts', (req, res) => {
  res.json({
    success: true,
    data: executiveDashboardData.alerts,
    timestamp: new Date().toISOString()
  });
});

app.get('/api/dashboard/integrations', (req, res) => {
  res.json({
    success: true,
    data: executiveDashboardData.integrationStatus,
    timestamp: new Date().toISOString()
  });
});

app.get('/api/dashboard/historical', (req, res) => {
  const { type = 'collectionRates', days = 7 } = req.query;
  const data = executiveDashboardData.historicalData[type] || executiveDashboardData.historicalData.collectionRates;
  
  res.json({
    success: true,
    data: data.slice(-days),
    type: type,
    timestamp: new Date().toISOString()
  });
});

// Promises to Pay Data
const promisesToPay = [
  {
    id: 'PTP001',
    customerId: 'CUST001',
    customerName: 'John Kamau Mwangi',
    customerPhone: '+254712345678',
    accountNumber: 'SAF001234567',
    outstandingAmount: 15750,
    promisedAmount: 5000,
    promiseDate: '2025-08-05',
    createdDate: '2025-08-01',
    createdBy: 'Agent Sarah Wanjiku',
    status: 'pending',
    priority: 'high',
    notes: 'Customer promised to pay after salary on 5th August',
    followUpDate: '2025-08-06',
    paymentMethod: 'M-Pesa',
    riskScore: 85,
    previousPTPs: 2,
    keepRate: 60
  },
  {
    id: 'PTP002',
    customerId: 'CUST003',
    customerName: 'Peter Ochieng Otieno',
    customerPhone: '+254734567890',
    accountNumber: 'SAF003456789',
    outstandingAmount: 25300,
    promisedAmount: 10000,
    promiseDate: '2025-08-10',
    createdDate: '2025-08-02',
    createdBy: 'Agent James Mwangi',
    status: 'overdue',
    priority: 'critical',
    notes: 'Customer has business payment expected. Third PTP this month.',
    followUpDate: '2025-08-11',
    paymentMethod: 'Bank Transfer',
    riskScore: 92,
    previousPTPs: 5,
    keepRate: 20
  },
  {
    id: 'PTP003',
    customerId: 'CUST006',
    customerName: 'Sarah Nyambura Kariuki',
    customerPhone: '+254767890123',
    accountNumber: 'SAF006789012',
    outstandingAmount: 18900,
    promisedAmount: 8000,
    promiseDate: '2025-08-08',
    createdDate: '2025-08-03',
    createdBy: 'Agent Mary Wanjiku',
    status: 'pending',
    priority: 'medium',
    notes: 'Customer agreed to partial payment. Willing to set up payment plan.',
    followUpDate: '2025-08-09',
    paymentMethod: 'M-Pesa',
    riskScore: 78,
    previousPTPs: 1,
    keepRate: 80
  },
  {
    id: 'PTP004',
    customerId: 'CUST002',
    customerName: 'Mary Wanjiku Njeri',
    customerPhone: '+254723456789',
    accountNumber: 'SAF002345678',
    outstandingAmount: 8500,
    promisedAmount: 8500,
    promiseDate: '2025-08-04',
    createdDate: '2025-08-01',
    createdBy: 'Agent David Kipchoge',
    status: 'kept',
    priority: 'low',
    notes: 'Full payment promised and received on time. Excellent customer.',
    followUpDate: null,
    paymentMethod: 'M-Pesa',
    riskScore: 45,
    previousPTPs: 0,
    keepRate: 100
  },
  {
    id: 'PTP005',
    customerId: 'CUST005',
    customerName: 'David Kipchoge Ruto',
    customerPhone: '+254756789012',
    accountNumber: 'SAF005678901',
    outstandingAmount: 12800,
    promisedAmount: 6400,
    promiseDate: '2025-08-07',
    createdDate: '2025-08-02',
    createdBy: 'Agent Grace Akinyi',
    status: 'pending',
    priority: 'medium',
    notes: 'Customer requested payment plan. Agreed to 50% now, 50% next month.',
    followUpDate: '2025-08-08',
    paymentMethod: 'Bank Transfer',
    riskScore: 68,
    previousPTPs: 1,
    keepRate: 75
  },
  {
    id: 'PTP006',
    customerId: 'CUST007',
    customerName: 'James Mwangi Kiprotich',
    customerPhone: '+254778901234',
    accountNumber: 'SAF007890123',
    outstandingAmount: 5600,
    promisedAmount: 2800,
    promiseDate: '2025-08-06',
    createdDate: '2025-08-03',
    createdBy: 'Agent Alice Wanjiru',
    status: 'broken',
    priority: 'high',
    notes: 'Customer failed to honor promise. Requires immediate follow-up.',
    followUpDate: '2025-08-07',
    paymentMethod: 'M-Pesa',
    riskScore: 35,
    previousPTPs: 0,
    keepRate: 0
  }
];

// Promises to Pay API endpoints

// Get all PTPs with filtering and pagination
app.get('/api/promises-to-pay', (req, res) => {
  const { 
    page = 1, 
    limit = 10, 
    status, 
    priority, 
    dateFrom, 
    dateTo,
    agentName,
    sortBy = 'promiseDate',
    sortOrder = 'asc'
  } = req.query;

  let filteredPTPs = [...promisesToPay];

  // Apply filters
  if (status) {
    filteredPTPs = filteredPTPs.filter(ptp => ptp.status.toLowerCase() === status.toLowerCase());
  }
  
  if (priority) {
    filteredPTPs = filteredPTPs.filter(ptp => ptp.priority.toLowerCase() === priority.toLowerCase());
  }

  if (agentName) {
    filteredPTPs = filteredPTPs.filter(ptp => 
      ptp.createdBy.toLowerCase().includes(agentName.toLowerCase())
    );
  }

  if (dateFrom) {
    filteredPTPs = filteredPTPs.filter(ptp => new Date(ptp.promiseDate) >= new Date(dateFrom));
  }

  if (dateTo) {
    filteredPTPs = filteredPTPs.filter(ptp => new Date(ptp.promiseDate) <= new Date(dateTo));
  }

  // Apply sorting
  filteredPTPs.sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    if (sortBy === 'promiseDate' || sortBy === 'createdDate') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }
    
    if (sortOrder === 'desc') {
      return bValue > aValue ? 1 : -1;
    }
    return aValue > bValue ? 1 : -1;
  });

  // Apply pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedPTPs = filteredPTPs.slice(startIndex, endIndex);

  // Calculate summary statistics
  const summary = {
    total: filteredPTPs.length,
    pending: filteredPTPs.filter(p => p.status === 'pending').length,
    overdue: filteredPTPs.filter(p => p.status === 'overdue').length,
    kept: filteredPTPs.filter(p => p.status === 'kept').length,
    broken: filteredPTPs.filter(p => p.status === 'broken').length,
    totalPromisedAmount: filteredPTPs.reduce((sum, p) => sum + p.promisedAmount, 0),
    averageKeepRate: filteredPTPs.length > 0 ? 
      filteredPTPs.reduce((sum, p) => sum + p.keepRate, 0) / filteredPTPs.length : 0
  };

  res.json({
    success: true,
    data: paginatedPTPs,
    summary: summary,
    pagination: {
      current: parseInt(page),
      total: Math.ceil(filteredPTPs.length / limit),
      count: paginatedPTPs.length,
      totalRecords: filteredPTPs.length
    },
    timestamp: new Date().toISOString()
  });
});

// Get PTP by ID
app.get('/api/promises-to-pay/:id', (req, res) => {
  const { id } = req.params;
  const ptp = promisesToPay.find(p => p.id === id);
  
  if (!ptp) {
    return res.status(404).json({ 
      success: false,
      error: 'Promise to Pay not found' 
    });
  }

  res.json({
    success: true,
    data: ptp,
    timestamp: new Date().toISOString()
  });
});

// Create new PTP
app.post('/api/promises-to-pay', (req, res) => {
  const {
    customerId,
    customerName,
    customerPhone,
    accountNumber,
    outstandingAmount,
    promisedAmount,
    promiseDate,
    createdBy,
    notes,
    paymentMethod,
    priority = 'medium'
  } = req.body;

  // Validate required fields
  if (!customerId || !promisedAmount || !promiseDate || !createdBy) {
    return res.status(400).json({
      success: false,
      error: 'Missing required fields: customerId, promisedAmount, promiseDate, createdBy'
    });
  }

  // Generate new PTP ID
  const newId = `PTP${String(promisesToPay.length + 1).padStart(3, '0')}`;
  
  const newPTP = {
    id: newId,
    customerId,
    customerName,
    customerPhone,
    accountNumber,
    outstandingAmount,
    promisedAmount: parseFloat(promisedAmount),
    promiseDate,
    createdDate: new Date().toISOString().split('T')[0],
    createdBy,
    status: 'pending',
    priority,
    notes: notes || '',
    followUpDate: new Date(new Date(promiseDate).getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    paymentMethod: paymentMethod || 'M-Pesa',
    riskScore: Math.floor(Math.random() * 100), // In real app, calculate based on customer data
    previousPTPs: 0,
    keepRate: 0
  };

  promisesToPay.push(newPTP);

  res.status(201).json({
    success: true,
    data: newPTP,
    message: 'Promise to Pay created successfully',
    timestamp: new Date().toISOString()
  });
});

// Update PTP status
app.put('/api/promises-to-pay/:id', (req, res) => {
  const { id } = req.params;
  const { status, notes, actualPaymentAmount, actualPaymentDate } = req.body;
  
  const ptpIndex = promisesToPay.findIndex(p => p.id === id);
  
  if (ptpIndex === -1) {
    return res.status(404).json({ 
      success: false,
      error: 'Promise to Pay not found' 
    });
  }

  const ptp = promisesToPay[ptpIndex];
  
  // Update fields
  if (status) ptp.status = status;
  if (notes) ptp.notes = notes;
  if (actualPaymentAmount) ptp.actualPaymentAmount = parseFloat(actualPaymentAmount);
  if (actualPaymentDate) ptp.actualPaymentDate = actualPaymentDate;
  
  // Update keep rate based on status
  if (status === 'kept') {
    ptp.keepRate = 100;
  } else if (status === 'broken') {
    ptp.keepRate = 0;
  } else if (status === 'partial' && actualPaymentAmount) {
    ptp.keepRate = Math.round((actualPaymentAmount / ptp.promisedAmount) * 100);
  }

  ptp.lastUpdated = new Date().toISOString();

  res.json({
    success: true,
    data: ptp,
    message: 'Promise to Pay updated successfully',
    timestamp: new Date().toISOString()
  });
});

// Delete PTP
app.delete('/api/promises-to-pay/:id', (req, res) => {
  const { id } = req.params;
  const ptpIndex = promisesToPay.findIndex(p => p.id === id);
  
  if (ptpIndex === -1) {
    return res.status(404).json({ 
      success: false,
      error: 'Promise to Pay not found' 
    });
  }

  promisesToPay.splice(ptpIndex, 1);

  res.json({
    success: true,
    message: 'Promise to Pay deleted successfully',
    timestamp: new Date().toISOString()
  });
});

// Get PTP analytics/dashboard data
app.get('/api/promises-to-pay/analytics', (req, res) => {
  const { dateFrom, dateTo } = req.query;
  
  let filteredPTPs = [...promisesToPay];
  
  if (dateFrom) {
    filteredPTPs = filteredPTPs.filter(ptp => new Date(ptp.createdDate) >= new Date(dateFrom));
  }
  
  if (dateTo) {
    filteredPTPs = filteredPTPs.filter(ptp => new Date(ptp.createdDate) <= new Date(dateTo));
  }

  const analytics = {
    totalPTPs: filteredPTPs.length,
    totalPromisedAmount: filteredPTPs.reduce((sum, p) => sum + p.promisedAmount, 0),
    statusBreakdown: {
      pending: filteredPTPs.filter(p => p.status === 'pending').length,
      kept: filteredPTPs.filter(p => p.status === 'kept').length,
      broken: filteredPTPs.filter(p => p.status === 'broken').length,
      overdue: filteredPTPs.filter(p => p.status === 'overdue').length,
      partial: filteredPTPs.filter(p => p.status === 'partial').length
    },
    priorityBreakdown: {
      critical: filteredPTPs.filter(p => p.priority === 'critical').length,
      high: filteredPTPs.filter(p => p.priority === 'high').length,
      medium: filteredPTPs.filter(p => p.priority === 'medium').length,
      low: filteredPTPs.filter(p => p.priority === 'low').length
    },
    averageKeepRate: filteredPTPs.length > 0 ? 
      filteredPTPs.reduce((sum, p) => sum + p.keepRate, 0) / filteredPTPs.length : 0,
    totalCollected: filteredPTPs
      .filter(p => p.status === 'kept')
      .reduce((sum, p) => sum + p.promisedAmount, 0),
    agentPerformance: filteredPTPs.reduce((acc, ptp) => {
      const agent = ptp.createdBy;
      if (!acc[agent]) {
        acc[agent] = { total: 0, kept: 0, keepRate: 0 };
      }
      acc[agent].total++;
      if (ptp.status === 'kept') acc[agent].kept++;
      acc[agent].keepRate = (acc[agent].kept / acc[agent].total) * 100;
      return acc;
    }, {})
  };

  res.json({
    success: true,
    data: analytics,
    timestamp: new Date().toISOString()
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'Safaricom Debt Intelligence API'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Safaricom Debt Intelligence API server running on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log('  GET /api/health - Health check');
  console.log('  GET /api/customers - Get all customers (with pagination)');
  console.log('  GET /api/customers/:id - Get customer by ID');
  console.log('  GET /api/customers/search?query=<query>&type=<type> - Search customers');
  console.log('  GET /api/dashboard/metrics - Executive dashboard KPI metrics');
  console.log('  GET /api/dashboard/regional - Regional performance data');
  console.log('  GET /api/dashboard/predictions - Predictive analytics data');
  console.log('  GET /api/dashboard/alerts - System alerts');
  console.log('  GET /api/dashboard/integrations - Integration status');
  console.log('  GET /api/dashboard/historical - Historical data');
  console.log('  GET /api/promises-to-pay - Get all promises to pay (with filtering)');
  console.log('  GET /api/promises-to-pay/:id - Get promise to pay by ID');
  console.log('  POST /api/promises-to-pay - Create new promise to pay');
  console.log('  PUT /api/promises-to-pay/:id - Update promise to pay status');
  console.log('  DELETE /api/promises-to-pay/:id - Delete promise to pay');
  console.log('  GET /api/promises-to-pay/analytics - Get PTP analytics data');
});

