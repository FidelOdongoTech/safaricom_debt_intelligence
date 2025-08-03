import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TeamFilterSidebar = ({ onFilterChange, selectedFilters }) => {
  const [expandedNodes, setExpandedNodes] = useState(['teams', 'regions']);
  const [searchTerm, setSearchTerm] = useState('');

  const teamHierarchy = [
    {
      id: 'nairobi-region',
      name: 'Nairobi Region',
      type: 'region',
      performance: 87,
      children: [
        {
          id: 'team-alpha',
          name: 'Team Alpha',
          type: 'team',
          manager: 'Sarah Kimani',
          performance: 92,
          agents: 12,
          children: [
            { id: 'agent-001', name: 'John Mwangi', type: 'agent', performance: 95, collections: 45 },
            { id: 'agent-002', name: 'Mary Wanjiku', type: 'agent', performance: 89, collections: 38 },
            { id: 'agent-003', name: 'Peter Ochieng', type: 'agent', performance: 91, collections: 42 }
          ]
        },
        {
          id: 'team-beta',
          name: 'Team Beta',
          type: 'team',
          manager: 'David Mutua',
          performance: 84,
          agents: 10,
          children: [
            { id: 'agent-004', name: 'Grace Akinyi', type: 'agent', performance: 88, collections: 35 },
            { id: 'agent-005', name: 'James Kiprotich', type: 'agent', performance: 82, collections: 29 }
          ]
        }
      ]
    },
    {
      id: 'mombasa-region',
      name: 'Mombasa Region',
      type: 'region',
      performance: 79,
      children: [
        {
          id: 'team-gamma',
          name: 'Team Gamma',
          type: 'team',
          manager: 'Hassan Ali',
          performance: 81,
          agents: 8,
          children: [
            { id: 'agent-006', name: 'Fatuma Mohamed', type: 'agent', performance: 85, collections: 32 },
            { id: 'agent-007', name: 'Omar Juma', type: 'agent', performance: 78, collections: 26 }
          ]
        }
      ]
    }
  ];

  const toggleNode = (nodeId) => {
    setExpandedNodes(prev => 
      prev?.includes(nodeId) 
        ? prev?.filter(id => id !== nodeId)
        : [...prev, nodeId]
    );
  };

  const getPerformanceColor = (performance) => {
    if (performance >= 90) return 'text-success';
    if (performance >= 80) return 'text-warning';
    return 'text-error';
  };

  const getPerformanceIcon = (performance) => {
    if (performance >= 90) return 'TrendingUp';
    if (performance >= 80) return 'Minus';
    return 'TrendingDown';
  };

  const handleNodeSelect = (node) => {
    onFilterChange({
      ...selectedFilters,
      selectedNode: node
    });
  };

  const renderNode = (node, level = 0) => {
    const isExpanded = expandedNodes?.includes(node?.id);
    const hasChildren = node?.children && node?.children?.length > 0;
    const isSelected = selectedFilters?.selectedNode?.id === node?.id;

    return (
      <div key={node?.id} className="select-none">
        <div 
          className={`flex items-center justify-between p-2 rounded-md cursor-pointer transition-quick hover:bg-muted ${
            isSelected ? 'bg-primary/10 text-primary' : 'text-foreground'
          }`}
          style={{ paddingLeft: `${(level * 16) + 8}px` }}
          onClick={() => handleNodeSelect(node)}
        >
          <div className="flex items-center space-x-2 flex-1 min-w-0">
            {hasChildren && (
              <button
                onClick={(e) => {
                  e?.stopPropagation();
                  toggleNode(node?.id);
                }}
                className="p-0.5 hover:bg-muted rounded"
              >
                <Icon 
                  name={isExpanded ? "ChevronDown" : "ChevronRight"} 
                  size={14} 
                />
              </button>
            )}
            {!hasChildren && <div className="w-5" />}
            
            <Icon 
              name={node?.type === 'region' ? 'MapPin' : node?.type === 'team' ? 'Users' : 'User'} 
              size={14} 
            />
            
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{node?.name}</div>
              {node?.type === 'team' && (
                <div className="text-xs text-muted-foreground">
                  {node?.manager} • {node?.agents} agents
                </div>
              )}
              {node?.type === 'agent' && (
                <div className="text-xs text-muted-foreground">
                  {node?.collections} collections
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <Icon 
              name={getPerformanceIcon(node?.performance)} 
              size={12} 
              className={getPerformanceColor(node?.performance)}
            />
            <span className={`text-xs font-medium ${getPerformanceColor(node?.performance)}`}>
              {node?.performance}%
            </span>
          </div>
        </div>
        {hasChildren && isExpanded && (
          <div>
            {node?.children?.map(child => renderNode(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const filteredHierarchy = teamHierarchy?.filter(node => 
    node?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    (node?.children && node?.children?.some(child => 
      child?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
      (child?.children && child?.children?.some(agent => 
        agent?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase())
      ))
    ))
  );

  return (
    <div className="h-full bg-card border-r border-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground mb-3">Team Structure</h2>
        
        {/* Search */}
        <div className="relative">
          <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search teams or agents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="w-full pl-10 pr-4 py-2 text-sm bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </div>
      {/* Performance Summary */}
      <div className="p-4 border-b border-border">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-success/10 p-3 rounded-md">
            <div className="text-xs text-muted-foreground">High Performers</div>
            <div className="text-lg font-semibold text-success">8</div>
          </div>
          <div className="bg-warning/10 p-3 rounded-md">
            <div className="text-xs text-muted-foreground">Needs Support</div>
            <div className="text-lg font-semibold text-warning">3</div>
          </div>
        </div>
      </div>
      {/* Team Tree */}
      <div className="flex-1 overflow-y-auto p-2">
        <div className="space-y-1">
          {filteredHierarchy?.map(node => renderNode(node))}
        </div>
      </div>
      {/* Actions */}
      <div className="p-4 border-t border-border space-y-2">
        <Button variant="outline" size="sm" className="w-full" iconName="UserPlus">
          Assign Tasks
        </Button>
        <Button variant="ghost" size="sm" className="w-full" iconName="BarChart3">
          View Reports
        </Button>
      </div>
    </div>
  );
};

export default TeamFilterSidebar;