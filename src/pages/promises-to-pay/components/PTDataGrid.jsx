import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const PTDataGrid = ({ 
  data, 
  loading, 
  pagination, 
  onPageChange, 
  onUpdatePTP, 
  onDeletePTP, 
  onSelectPTP 
}) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [editingRow, setEditingRow] = useState(null);
  const [editData, setEditData] = useState({});

  const statusOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'kept', label: 'Kept' },
    { value: 'broken', label: 'Broken' },
    { value: 'overdue', label: 'Overdue' },
    { value: 'partial', label: 'Partial' }
  ];

  const priorityOptions = [
    { value: 'critical', label: 'Critical' },
    { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' }
  ];

  const getStatusBadge = (status) => {
    const statusMap = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      kept: 'bg-green-100 text-green-800 border-green-200',
      broken: 'bg-red-100 text-red-800 border-red-200',
      overdue: 'bg-orange-100 text-orange-800 border-orange-200',
      partial: 'bg-blue-100 text-blue-800 border-blue-200'
    };
    
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${statusMap[status] || statusMap.pending}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getPriorityBadge = (priority) => {
    const priorityMap = {
      critical: 'bg-red-100 text-red-800 border-red-200',
      high: 'bg-orange-100 text-orange-800 border-orange-200',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      low: 'bg-green-100 text-green-800 border-green-200'
    };
    
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${priorityMap[priority] || priorityMap.medium}`}>
        {priority.charAt(0).toUpperCase() + priority.slice(1)}
      </span>
    );
  };

  const handleEdit = (ptp) => {
    setEditingRow(ptp.id);
    setEditData({
      status: ptp.status,
      priority: ptp.priority,
      notes: ptp.notes
    });
  };

  const handleSaveEdit = (id) => {
    onUpdatePTP(id, editData);
    setEditingRow(null);
    setEditData({});
  };

  const handleCancelEdit = () => {
    setEditingRow(null);
    setEditData({});
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatCurrency = (amount) => {
    return `KES ${amount.toLocaleString()}`;
  };

  const isOverdue = (promiseDate, status) => {
    return status === 'pending' && new Date(promiseDate) < new Date();
  };

  if (loading) {
    return (
      <div className="bg-card border border-border rounded-lg">
        <div className="p-6">
          <div className="animate-pulse space-y-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="h-12 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Table Header */}
      <div className="bg-muted/30 border-b border-border px-6 py-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">
            Promises to Pay ({pagination.totalRecords})
          </h3>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">
              Showing {((pagination.current - 1) * pagination.limit) + 1} to{' '}
              {Math.min(pagination.current * pagination.limit, pagination.totalRecords)} of{' '}
              {pagination.totalRecords} entries
            </span>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/20 border-b border-border">
            <tr>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Customer
              </th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Amount
              </th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Promise Date
              </th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Status
              </th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Priority
              </th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Agent
              </th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {data.map((ptp) => (
              <tr 
                key={ptp.id} 
                className={`hover:bg-muted/10 transition-colors ${
                  isOverdue(ptp.promiseDate, ptp.status) ? 'bg-red-50' : ''
                }`}
              >
                <td className="px-6 py-4">
                  <div>
                    <div className="font-medium text-foreground">{ptp.customerName}</div>
                    <div className="text-sm text-muted-foreground">{ptp.customerPhone}</div>
                    <div className="text-xs text-muted-foreground">{ptp.accountNumber}</div>
                  </div>
                </td>
                
                <td className="px-6 py-4">
                  <div>
                    <div className="font-medium text-foreground">
                      {formatCurrency(ptp.promisedAmount)}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      of {formatCurrency(ptp.outstandingAmount)}
                    </div>
                  </div>
                </td>
                
                <td className="px-6 py-4">
                  <div>
                    <div className="font-medium text-foreground">
                      {formatDate(ptp.promiseDate)}
                    </div>
                    {isOverdue(ptp.promiseDate, ptp.status) && (
                      <div className="text-xs text-red-600 font-medium">
                        <Icon name="AlertTriangle" size={12} className="inline mr-1" />
                        Overdue
                      </div>
                    )}
                  </div>
                </td>
                
                <td className="px-6 py-4">
                  {editingRow === ptp.id ? (
                    <Select
                      options={statusOptions}
                      value={editData.status}
                      onChange={(value) => setEditData(prev => ({ ...prev, status: value }))}
                      className="w-32"
                    />
                  ) : (
                    getStatusBadge(ptp.status)
                  )}
                </td>
                
                <td className="px-6 py-4">
                  {editingRow === ptp.id ? (
                    <Select
                      options={priorityOptions}
                      value={editData.priority}
                      onChange={(value) => setEditData(prev => ({ ...prev, priority: value }))}
                      className="w-32"
                    />
                  ) : (
                    getPriorityBadge(ptp.priority)
                  )}
                </td>
                
                <td className="px-6 py-4">
                  <div className="text-sm text-foreground">{ptp.createdBy}</div>
                  <div className="text-xs text-muted-foreground">
                    Created: {formatDate(ptp.createdDate)}
                  </div>
                </td>
                
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    {editingRow === ptp.id ? (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          iconName="Check"
                          onClick={() => handleSaveEdit(ptp.id)}
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          iconName="X"
                          onClick={handleCancelEdit}
                        />
                      </>
                    ) : (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          iconName="Edit"
                          onClick={() => handleEdit(ptp)}
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          iconName="Trash2"
                          onClick={() => onDeletePTP(ptp.id)}
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          iconName="Eye"
                          onClick={() => onSelectPTP(ptp)}
                        />
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination.total > 1 && (
        <div className="bg-muted/20 border-t border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Page {pagination.current} of {pagination.total}
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="ChevronLeft"
                disabled={pagination.current === 1}
                onClick={() => onPageChange(pagination.current - 1)}
              />
              
              {Array.from({ length: Math.min(5, pagination.total) }, (_, i) => {
                const page = i + 1;
                return (
                  <Button
                    key={page}
                    variant={pagination.current === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => onPageChange(page)}
                  >
                    {page}
                  </Button>
                );
              })}
              
              <Button
                variant="outline"
                size="sm"
                iconName="ChevronRight"
                disabled={pagination.current === pagination.total}
                onClick={() => onPageChange(pagination.current + 1)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PTDataGrid;

