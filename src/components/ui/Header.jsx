import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [integrationStatus, setIntegrationStatus] = useState({
    mpesa: 'connected',
    crm: 'connected',
    billing: 'warning'
  });
  const location = useLocation();

  const navigationItems = [
    {
      label: 'Customers',
      items: [
        { 
          label: 'Risk Assessment', 
          path: '/customer-risk-assessment-interface',
          icon: 'Shield'
        },
        { 
          label: 'Communication Hub', 
          path: '/customer-communication-hub',
          icon: 'MessageSquare'
        }
      ]
    },
    {
      label: 'Operations',
      items: [
        { 
          label: 'Collection Queue', 
          path: '/collection-queue-management-system',
          icon: 'List'
        },
        { 
          label: 'Payment Plans', 
          path: '/payment-plan-management-interface',
          icon: 'CreditCard'
        },
        { 
          label: 'Promises to Pay', 
          path: '/promises-to-pay',
          icon: 'FileText'
        }
      ]
    },
    {
      label: 'Analytics',
      items: [
        { 
          label: 'Manager Workbench', 
          path: '/debt-manager-analytics-workbench',
          icon: 'BarChart3'
        },
        { 
          label: 'Executive Dashboard', 
          path: '/executive-analytics-dashboard',
          icon: 'TrendingUp'
        }
      ]
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'bg-success';
      case 'warning': return 'bg-warning';
      case 'error': return 'bg-error';
      default: return 'bg-muted';
    }
  };

  const getActiveSection = () => {
    const currentPath = location.pathname;
    for (const section of navigationItems) {
      if (section?.items?.some(item => item?.path === currentPath)) {
        return section?.label;
      }
    }
    return null;
  };

  const isItemActive = (path) => location.pathname === path;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border shadow-soft">
        <div className="flex items-center justify-between h-16 px-6">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="/assets/images/safaricom-logo.png" 
              alt="Safaricom" 
              className="h-8 w-auto"
            />
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground leading-none">
                Debt Intelligence
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationItems?.map((section) => (
              <div key={section?.label} className="relative group">
                <Link to={section?.items[0]?.path} className={`flex items-center space-x-1 px-3 py-2 text-sm font-medium rounded-md transition-quick ${
                  getActiveSection() === section?.label
                    ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}>
                  <span>{section?.label}</span>
                  <Icon name="ChevronDown" size={16} />
                </Link>
                
                {/* Dropdown Menu */}
                <div className="absolute top-full left-0 mt-1 w-56 bg-popover border border-border rounded-md shadow-medium opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="py-2">
                    {section?.items?.map((item) => (
                      <Link
                        key={item?.path}
                        to={item?.path}
                        className={`flex items-center space-x-3 px-4 py-2 text-sm transition-quick ${
                          isItemActive(item?.path)
                            ? 'text-primary bg-primary/10' : 'text-popover-foreground hover:bg-muted'
                        }`}
                      >
                        <Icon name={item?.icon} size={16} />
                        <span>{item?.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </nav>

          {/* Integration Status & Actions */}
          <div className="flex items-center space-x-4">
            {/* Integration Status */}
            <div className="hidden lg:flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <div className={`w-2 h-2 rounded-full ${getStatusColor(integrationStatus?.mpesa)}`} />
                <span className="text-xs text-muted-foreground">M-Pesa</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className={`w-2 h-2 rounded-full ${getStatusColor(integrationStatus?.crm)}`} />
                <span className="text-xs text-muted-foreground">CRM</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className={`w-2 h-2 rounded-full ${getStatusColor(integrationStatus?.billing)}`} />
                <span className="text-xs text-muted-foreground">Billing</span>
              </div>
            </div>

            {/* User Menu */}
            <div className="relative group">
              <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="User" size={14} color="white" />
                </div>
                <span className="hidden sm:inline text-sm">Agent</span>
                <Icon name="ChevronDown" size={14} />
              </Button>
              
              <div className="absolute top-full right-0 mt-1 w-48 bg-popover border border-border rounded-md shadow-medium opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2">
                  <button className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-quick">
                    <Icon name="Settings" size={16} />
                    <span>Settings</span>
                  </button>
                  <button className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-quick">
                    <Icon name="HelpCircle" size={16} />
                    <span>Help</span>
                  </button>
                  <div className="border-t border-border my-1" />
                  <button className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-error hover:bg-error/10 transition-quick">
                    <Icon name="LogOut" size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-card border-t border-border">
            <div className="px-4 py-4 space-y-4">
              {navigationItems?.map((section) => (
                <div key={section?.label} className="space-y-2">
                  <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                    {section?.label}
                  </h3>
                  <div className="space-y-1">
                    {section?.items?.map((item) => (
                      <Link
                        key={item?.path}
                        to={item?.path}
                        className={`flex items-center space-x-3 px-3 py-2 rounded-md text-sm transition-quick ${
                          isItemActive(item?.path)
                            ? 'text-primary bg-primary/10' : 'text-foreground hover:bg-muted'
                        }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <Icon name={item?.icon} size={16} />
                        <span>{item?.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              
              {/* Mobile Integration Status */}
              <div className="pt-4 border-t border-border">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  System Status
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">M-Pesa Integration</span>
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(integrationStatus?.mpesa)}`} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">CRM System</span>
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(integrationStatus?.crm)}`} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">Billing System</span>
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(integrationStatus?.billing)}`} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Header;

