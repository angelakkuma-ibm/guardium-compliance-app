import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Header,
  HeaderName,
  HeaderNavigation,
  HeaderMenuItem,
  HeaderGlobalBar,
  HeaderGlobalAction
} from '@carbon/react';
import { UserAvatar, Notification } from '@carbon/icons-react';

function AppHeader() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <Header aria-label="IBM Guardium Compliance">
      <HeaderName href="#" prefix="IBM" onClick={(e) => { e.preventDefault(); navigate('/'); }}>
        Guardium Compliance
      </HeaderName>
      <HeaderNavigation aria-label="Main navigation">
        <HeaderMenuItem
          isActive={isActive('/policies')}
          onClick={() => navigate('/policies')}
        >
          Policies
        </HeaderMenuItem>
        <HeaderMenuItem
          isActive={isActive('/frameworks')}
          onClick={() => navigate('/frameworks')}
        >
          Frameworks
        </HeaderMenuItem>
        <HeaderMenuItem
          isActive={isActive('/smart-assistant')}
          onClick={() => navigate('/smart-assistant')}
        >
          Smart Assistant
        </HeaderMenuItem>
      </HeaderNavigation>
      <HeaderGlobalBar>
        <HeaderGlobalAction aria-label="Notifications" tooltipAlignment="end">
          <Notification size={20} />
        </HeaderGlobalAction>
        <HeaderGlobalAction aria-label="User Profile" tooltipAlignment="end">
          <UserAvatar size={20} />
        </HeaderGlobalAction>
      </HeaderGlobalBar>
    </Header>
  );
}

export default AppHeader;

// Made with Bob
