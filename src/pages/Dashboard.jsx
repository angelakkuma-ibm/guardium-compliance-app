import React, { useState } from 'react';
import { Grid, Column, Button, Tile } from '@carbon/react';
import { Rocket, ChartLine, Security, CloudApp } from '@carbon/icons-react';
import Day0Day2Tearsheet from '../components/Day0Day2Tearsheet';
import './Dashboard.scss';

const Dashboard = () => {
  const [tearsheetOpen, setTearsheetOpen] = useState(false);

  return (
    <div className="dashboard-page">
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <div className="page-header">
            <h1>Guardium Dashboard</h1>
            <p>Welcome to IBM Guardium Data Protection</p>
          </div>
        </Column>
      </Grid>

      <Grid narrow>
        <Column sm={4} md={4} lg={4}>
          <Tile className="dashboard-tile">
            <Rocket size={32} className="tile-icon" />
            <h3>Quick Start</h3>
            <p>Get started with Guardium in less than 60 minutes</p>
            <Button
              kind="primary"
              size="sm"
              onClick={() => setTearsheetOpen(true)}
            >
              Launch Quick Start
            </Button>
          </Tile>
        </Column>

        <Column sm={4} md={4} lg={4}>
          <Tile className="dashboard-tile">
            <ChartLine size={32} className="tile-icon" />
            <h3>Compliance Reports</h3>
            <p>View your compliance status and reports</p>
            <Button kind="secondary" size="sm">
              View Reports
            </Button>
          </Tile>
        </Column>

        <Column sm={4} md={4} lg={4}>
          <Tile className="dashboard-tile">
            <Security size={32} className="tile-icon" />
            <h3>Security Alerts</h3>
            <p>Monitor security events and alerts</p>
            <Button kind="secondary" size="sm">
              View Alerts
            </Button>
          </Tile>
        </Column>

        <Column sm={4} md={4} lg={4}>
          <Tile className="dashboard-tile">
            <CloudApp size={32} className="tile-icon" />
            <h3>Database Monitoring</h3>
            <p>Monitor your databases in real-time</p>
            <Button kind="secondary" size="sm">
              View Databases
            </Button>
          </Tile>
        </Column>
      </Grid>

      <Grid>
        <Column sm={4} md={8} lg={16}>
          <div className="info-section">
            <h2>Day 0/Day 2 Experience</h2>
            <p>
              Click "Launch Quick Start" above to see the Day 0/Day 2 experience
              built with Carbon for IBM Products Tearsheet component.
            </p>
            <ul>
              <li><strong>Day 0:</strong> Immediate value with compliance reports and shadow IT discovery</li>
              <li><strong>Day 2:</strong> Continuous cloud discovery for ongoing compliance</li>
            </ul>
          </div>
        </Column>
      </Grid>

      <Day0Day2Tearsheet
        open={tearsheetOpen}
        onClose={() => setTearsheetOpen(false)}
      />
    </div>
  );
};

export default Dashboard;

// Made with Bob
