import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Content, Theme } from '@carbon/react';
import AppHeader from './components/AppHeader';
import ComplianceMonitoring from './pages/ComplianceMonitoring';
import Dashboard from './pages/Dashboard';
import LandingPage from './pages/LandingPage';
import SmartAssistant from './pages/SmartAssistant';
import PolicyList from './pages/PolicyList';
import FrameworkExplorer from './pages/FrameworkExplorer';
import UsageBilling from './pages/UsageBilling';
import './App.scss';

function App() {
  return (
    <Theme theme="g10">
      <Router>
        <AppHeader />
        <Content>
          <Routes>
            <Route path="/" element={<ComplianceMonitoring />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/landing" element={<LandingPage />} />
            <Route path="/smart-assistant" element={<SmartAssistant />} />
            <Route path="/policies" element={<PolicyList />} />
            <Route path="/frameworks" element={<FrameworkExplorer />} />
            <Route path="/usage-billing" element={<UsageBilling />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Content>
      </Router>
    </Theme>
  );
}

export default App;

// Made with Bob
