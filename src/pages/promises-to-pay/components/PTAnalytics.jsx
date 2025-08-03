import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const PTAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await fetch('http://localhost:3002/api/promises-to-pay/analytics');
      const result = await response.json();
      if (result.success) {
        setAnalytics(result.data);
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-muted rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="h-24 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="text-center text-muted-foreground">
          <Icon name="AlertCircle" size={48} className="mx-auto mb-2" />
          <p>Unable to load analytics data</p>
        </div>
      </div>
    );
  }

  const statusData = [
    { label: 'Pending', value: analytics.statusBreakdown.pending, color: 'bg-yellow-500' },
    { label: 'Kept', value: analytics.statusBreakdown.kept, color: 'bg-green-500' },
    { label: 'Broken', value: analytics.statusBreakdown.broken, color: 'bg-red-500' },
    { label: 'Overdue', value: analytics.statusBreakdown.overdue, color: 'bg-orange-500' },
    { label: 'Partial', value: analytics.statusBreakdown.partial, color: 'bg-blue-500' }
  ];

  const priorityData = [
    { label: 'Critical', value: analytics.priorityBreakdown.critical, color: 'bg-red-600' },
    { label: 'High', value: analytics.priorityBreakdown.high, color: 'bg-orange-500' },
    { label: 'Medium', value: analytics.priorityBreakdown.medium, color: 'bg-yellow-500' },
    { label: 'Low', value: analytics.priorityBreakdown.low, color: 'bg-green-500' }
  ];

  const agentPerformance = Object.entries(analytics.agentPerformance || {})
    .map(([agent, data]) => ({ agent, ...data }))
    .sort((a, b) => b.keepRate - a.keepRate);

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header */}
      <div className="bg-muted/30 border-b border-border px-6 py-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center">
          <Icon name="BarChart3" size={20} className="mr-2" />
          Promises to Pay Analytics
        </h3>
      </div>

      <div className="p-6 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">Total PTPs</p>
                <p className="text-2xl font-bold text-blue-700">{analytics.totalPTPs}</p>
              </div>
              <Icon name="FileText" size={24} className="text-blue-600" />
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Total Promised</p>
                <p className="text-2xl font-bold text-green-700">
                  KES {analytics.totalPromisedAmount.toLocaleString()}
                </p>
              </div>
              <Icon name="DollarSign" size={24} className="text-green-600" />
            </div>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 font-medium">Total Collected</p>
                <p className="text-2xl font-bold text-purple-700">
                  KES {analytics.totalCollected.toLocaleString()}
                </p>
              </div>
              <Icon name="TrendingUp" size={24} className="text-purple-600" />
            </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-indigo-600 font-medium">Keep Rate</p>
                <p className="text-2xl font-bold text-indigo-700">
                  {analytics.averageKeepRate.toFixed(1)}%
                </p>
              </div>
              <Icon name="Target" size={24} className="text-indigo-600" />
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Status Breakdown */}
          <div className="bg-muted/20 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-foreground mb-4">Status Breakdown</h4>
            <div className="space-y-3">
              {statusData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <span className="text-sm text-foreground">{item.label}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-foreground">{item.value}</span>
                    <div className="w-20 bg-muted rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${item.color}`}
                        style={{
                          width: `${analytics.totalPTPs > 0 ? (item.value / analytics.totalPTPs) * 100 : 0}%`
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Priority Breakdown */}
          <div className="bg-muted/20 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-foreground mb-4">Priority Breakdown</h4>
            <div className="space-y-3">
              {priorityData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <span className="text-sm text-foreground">{item.label}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-foreground">{item.value}</span>
                    <div className="w-20 bg-muted rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${item.color}`}
                        style={{
                          width: `${analytics.totalPTPs > 0 ? (item.value / analytics.totalPTPs) * 100 : 0}%`
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Agent Performance */}
        <div className="bg-muted/20 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-foreground mb-4">Agent Performance</h4>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 text-xs font-medium text-muted-foreground uppercase">Agent</th>
                  <th className="text-right py-2 text-xs font-medium text-muted-foreground uppercase">Total PTPs</th>
                  <th className="text-right py-2 text-xs font-medium text-muted-foreground uppercase">Kept</th>
                  <th className="text-right py-2 text-xs font-medium text-muted-foreground uppercase">Keep Rate</th>
                  <th className="text-right py-2 text-xs font-medium text-muted-foreground uppercase">Performance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {agentPerformance.slice(0, 5).map((agent, index) => (
                  <tr key={index}>
                    <td className="py-3 text-sm text-foreground">{agent.agent}</td>
                    <td className="py-3 text-sm text-foreground text-right">{agent.total}</td>
                    <td className="py-3 text-sm text-foreground text-right">{agent.kept}</td>
                    <td className="py-3 text-sm text-foreground text-right">{agent.keepRate.toFixed(1)}%</td>
                    <td className="py-3 text-right">
                      <div className="w-20 bg-muted rounded-full h-2 ml-auto">
                        <div
                          className={`h-2 rounded-full ${
                            agent.keepRate >= 80 ? 'bg-green-500' :
                            agent.keepRate >= 60 ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${agent.keepRate}%` }}
                        ></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PTAnalytics;

