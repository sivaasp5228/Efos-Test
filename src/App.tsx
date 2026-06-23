import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { Leads } from './pages/Leads';
import { PriorityLeads } from './pages/PriorityLeads';
import { AIMessages } from './pages/AIMessages';
import { FollowUps } from './pages/FollowUps';
import { EnrollmentTracking } from './pages/EnrollmentTracking';
import { Analytics } from './pages/Analytics';
import { GoogleSheetsSync } from './pages/GoogleSheetsSync';
import { Settings } from './pages/Settings';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="leads" element={<Leads />} />
            <Route path="priority" element={<PriorityLeads />} />
            <Route path="messages" element={<AIMessages />} />
            <Route path="follow-ups" element={<FollowUps />} />
            <Route path="tracking" element={<EnrollmentTracking />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="sync" element={<GoogleSheetsSync />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
