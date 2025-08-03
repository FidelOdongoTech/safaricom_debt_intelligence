import React from 'react';
import Icon from '../../../components/AppIcon';

const PTSummaryCards = ({ summary, loading }) => {
  const cards = [
    {
      title: 'Total PTPs',
      value: summary.total || 0,
      icon: 'FileText',
      color: 'blue',
      subtitle: 'All promises'
    },
    {
      title: 'Pending',
      value: summary.pending || 0,
      icon: 'Clock',
      color: 'yellow',
      subtitle: 'Awaiting payment'
    },
    {
      title: 'Kept',
      value: summary.kept || 0,
      icon: 'CheckCircle',
      color: 'green',
      subtitle: 'Promises honored'
    },
    {
      title: 'Broken',
      value: summary.broken || 0,
      icon: 'XCircle',
      color: 'red',
      subtitle: 'Failed promises'
    },
    {
      title: 'Overdue',
      value: summary.overdue || 0,
      icon: 'AlertTriangle',
      color: 'orange',
      subtitle: 'Past due date'
    },
    {
      title: 'Total Promised',
      value: `KES ${(summary.totalPromisedAmount || 0).toLocaleString()}`,
      icon: 'DollarSign',
      color: 'purple',
      subtitle: 'Total amount'
    },
    {
      title: 'Keep Rate',
      value: `${(summary.averageKeepRate || 0).toFixed(1)}%`,
      icon: 'TrendingUp',
      color: 'indigo',
      subtitle: 'Average performance'
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: 'bg-blue-50 border-blue-200 text-blue-700',
      yellow: 'bg-yellow-50 border-yellow-200 text-yellow-700',
      green: 'bg-green-50 border-green-200 text-green-700',
      red: 'bg-red-50 border-red-200 text-red-700',
      orange: 'bg-orange-50 border-orange-200 text-orange-700',
      purple: 'bg-purple-50 border-purple-200 text-purple-700',
      indigo: 'bg-indigo-50 border-indigo-200 text-indigo-700'
    };
    return colorMap[color] || colorMap.blue;
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {Array.from({ length: 7 }).map((_, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-4 animate-pulse">
            <div className="flex items-center justify-between mb-2">
              <div className="w-4 h-4 bg-muted rounded"></div>
              <div className="w-6 h-6 bg-muted rounded"></div>
            </div>
            <div className="w-16 h-6 bg-muted rounded mb-1"></div>
            <div className="w-20 h-3 bg-muted rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`bg-card border rounded-lg p-4 hover:shadow-md transition-shadow ${getColorClasses(card.color)}`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium uppercase tracking-wide opacity-70">
              {card.title}
            </span>
            <Icon name={card.icon} size={20} className="opacity-70" />
          </div>
          
          <div className="text-2xl font-bold mb-1">
            {card.value}
          </div>
          
          <div className="text-xs opacity-60">
            {card.subtitle}
          </div>
        </div>
      ))}
    </div>
  );
};

export default PTSummaryCards;

