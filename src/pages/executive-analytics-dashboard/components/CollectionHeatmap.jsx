import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CollectionHeatmap = () => {
  const [selectedRegion, setSelectedRegion] = useState(null);

  const heatmapData = [
    { region: 'Nairobi', performance: 92, amount: 'KES 45.2M', color: 'bg-success' },
    { region: 'Mombasa', performance: 87, amount: 'KES 32.1M', color: 'bg-success' },
    { region: 'Kisumu', performance: 78, amount: 'KES 18.7M', color: 'bg-warning' },
    { region: 'Nakuru', performance: 85, amount: 'KES 24.3M', color: 'bg-success' },
    { region: 'Eldoret', performance: 72, amount: 'KES 15.9M', color: 'bg-warning' },
    { region: 'Thika', performance: 89, amount: 'KES 28.4M', color: 'bg-success' },
    { region: 'Meru', performance: 65, amount: 'KES 12.1M', color: 'bg-error' },
    { region: 'Nyeri', performance: 81, amount: 'KES 19.8M', color: 'bg-warning' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Collection Performance by Region</h3>
          <p className="text-sm text-muted-foreground">Recovery rates and amounts collected</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 bg-success rounded"></div>
            <span className="text-muted-foreground">&gt;80%</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 bg-warning rounded"></div>
            <span className="text-muted-foreground">60-80%</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 bg-error rounded"></div>
            <span className="text-muted-foreground">&lt;60%</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {heatmapData?.map((item) => (
          <div
            key={item?.region}
            className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
              selectedRegion === item?.region 
                ? 'border-primary bg-primary/5' :'border-transparent hover:border-border'
            }`}
            onClick={() => setSelectedRegion(selectedRegion === item?.region ? null : item?.region)}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">{item?.region}</span>
              <div className={`w-3 h-3 rounded-full ${item?.color}`}></div>
            </div>
            <div className="space-y-1">
              <div className="text-lg font-bold text-foreground">{item?.performance}%</div>
              <div className="text-xs text-muted-foreground">{item?.amount}</div>
            </div>
            {selectedRegion === item?.region && (
              <div className="mt-3 pt-3 border-t border-border">
                <div className="flex items-center space-x-2 text-xs text-primary">
                  <Icon name="TrendingUp" size={12} />
                  <span>View Details</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {selectedRegion && (
        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <h4 className="text-sm font-medium text-foreground mb-2">{selectedRegion} - Detailed Metrics</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-muted-foreground">Active Cases:</span>
              <div className="font-medium text-foreground">2,847</div>
            </div>
            <div>
              <span className="text-muted-foreground">Avg. Recovery Time:</span>
              <div className="font-medium text-foreground">18 days</div>
            </div>
            <div>
              <span className="text-muted-foreground">Success Rate:</span>
              <div className="font-medium text-foreground">73%</div>
            </div>
            <div>
              <span className="text-muted-foreground">Cost per Case:</span>
              <div className="font-medium text-foreground">KES 245</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollectionHeatmap;