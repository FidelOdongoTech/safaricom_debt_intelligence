import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ExecutiveAnalyticsDashboard from './pages/executive-analytics-dashboard';
import PaymentPlanManagementInterface from './pages/payment-plan-management-interface';
import CustomerRiskAssessmentInterface from './pages/customer-risk-assessment-interface';
import CollectionQueueManagementSystem from './pages/collection-queue-management-system';
import CustomerCommunicationHub from './pages/customer-communication-hub';
import DebtManagerAnalyticsWorkbench from './pages/debt-manager-analytics-workbench';
import PromisesToPayPage from './pages/promises-to-pay';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
                <Route path="/analytics" element={<ExecutiveAnalyticsDashboard />} />
        <Route path="/customers" element={<CollectionQueueManagementSystem />} />
        {/* Define your route here */}
        <Route path="/" element={<CollectionQueueManagementSystem />} />
        <Route path="/executive-analytics-dashboard" element={<ExecutiveAnalyticsDashboard />} />
        <Route path="/payment-plan-management-interface" element={<PaymentPlanManagementInterface />} />
        <Route path="/customer-risk-assessment-interface" element={<CustomerRiskAssessmentInterface />} />
        <Route path="/collection-queue-management-system" element={<CollectionQueueManagementSystem />} />
        <Route path="/customer-communication-hub" element={<CustomerCommunicationHub />} />
        <Route path="/debt-manager-analytics-workbench" element={<DebtManagerAnalyticsWorkbench />} />
        <Route path="/promises-to-pay" element={<PromisesToPayPage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;



