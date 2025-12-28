"use client";

import { useState } from 'react';
import { Homepage } from './components/auth/homepage';
import { LoginPage } from './components/auth/login-page';
import { SignupPage } from './components/auth/signup-page';
import { SubscriptionPage } from './components/billing/subscription-page';
import { ComplianceAutomation } from './components/compliance/compliance-automation';
import { DashboardPage } from './components/dashboard/dashboard-page';
import { AppLayout } from './components/layout/app-layout';
import { LeasesPage } from './components/leases/leases-page';
import { ListingsPage } from './components/listings/listings-page';
import { MaintenancePage } from './components/maintenance/maintenance-page';
import { PaymentsPage } from './components/payments/payments-page';
import { ProfilePage } from './components/profile/profile-page';
import { PropertiesPage } from './components/properties/properties-page';
import { ReportsPage } from './components/reports/reports-page';
import { SettingsPage } from './components/settings/settings-page';
import { TenantDashboard } from './components/tenant-portal/tenant-dashboard';
import { ScreeningWorkflow } from './components/tenant-screening/screening-workflow';
import { TenantsPage } from './components/tenants/tenants-page';
import { Toaster } from './components/ui/sonner';
import { VendorsPage } from './components/vendors/vendors-page';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<'homepage' | 'login' | 'signup' | 'app'>('homepage');
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentView('app');
  };

  const handleSignup = () => {
    setIsAuthenticated(true);
    setCurrentView('app');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('homepage');
    setCurrentPage('dashboard');
  };

  const handleNavigate = (view: 'homepage' | 'login' | 'signup') => {
    setCurrentView(view);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'properties':
        return <PropertiesPage />;
      case 'tenants':
        return <TenantsPage />;
      case 'maintenance':
        return <MaintenancePage />;
      case 'payments':
        return <PaymentsPage />;
      case 'reports':
        return <ReportsPage />;
      case 'leases':
        return <LeasesPage />;
      case 'listings':
        return <ListingsPage />;
      case 'vendors':
        return <VendorsPage />;
      case 'tenant-portal':
        return <TenantDashboard />;
      case 'profile':
        return <ProfilePage />;
      case 'subscription':
        return <SubscriptionPage />;
      case 'tenant-screening':
        return <ScreeningWorkflow />;
      case 'compliance':
        return <ComplianceAutomation />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  const renderView = () => {
    switch (currentView) {
      case 'homepage':
        return <Homepage />;
      case 'login':
        return <LoginPage />;
      case 'signup':
        return <SignupPage />;
      case 'app':
        return (
          <AppLayout currentPage={currentPage} onNavigate={setCurrentPage} onLogout={handleLogout}>
            {renderPage()}
          </AppLayout>
        );
      default:
        return <Homepage />;
    }
  };

  return (
    <>
      {renderView()}
      <Toaster />
    </>
  );
}