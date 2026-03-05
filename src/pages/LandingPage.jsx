import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Grid, Column, Button, Tile } from '@carbon/react';
import { Rocket, ListChecked, ChartBubble } from '@carbon/icons-react';
import './LandingPage.scss';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <div className="landing-page__hero">
            <h1>IBM Guardium Data Protection</h1>
            <h2>Compliance Policy Management</h2>
            <p className="landing-page__description">
              Streamline your compliance journey with intelligent policy recommendations
              and comprehensive framework coverage across 19+ global regulations.
            </p>
          </div>
        </Column>
      </Grid>

      <Grid className="landing-page__cards">
        <Column sm={4} md={4} lg={5}>
          <Tile className="landing-page__card">
            <Rocket size={32} className="landing-page__card-icon" />
            <h3>New User?</h3>
            <p>
              Get started with our Smart Assistant. Receive personalized policy
              recommendations based on your geography and industry.
            </p>
            <Button
              kind="primary"
              onClick={() => navigate('/smart-assistant')}
            >
              Start Smart Assistant
            </Button>
          </Tile>
        </Column>

        <Column sm={4} md={4} lg={5}>
          <Tile className="landing-page__card">
            <ListChecked size={32} className="landing-page__card-icon" />
            <h3>Existing User?</h3>
            <p>
              Access your policy library with enhanced organization, framework
              grouping, and suggested templates.
            </p>
            <Button
              kind="secondary"
              onClick={() => navigate('/policies')}
            >
              View Policies
            </Button>
          </Tile>
        </Column>

        <Column sm={4} md={4} lg={6}>
          <Tile className="landing-page__card">
            <ChartBubble size={32} className="landing-page__card-icon" />
            <h3>Explore Frameworks</h3>
            <p>
              Discover our comprehensive coverage of 19 compliance frameworks
              including GDPR, HIPAA, SOX, PCI-DSS, and more.
            </p>
            <Button
              kind="tertiary"
              onClick={() => navigate('/frameworks')}
            >
              Explore Frameworks
            </Button>
          </Tile>
        </Column>
      </Grid>

      <Grid>
        <Column sm={4} md={8} lg={16}>
          <div className="landing-page__stats">
            <div className="landing-page__stat">
              <h4>19+</h4>
              <p>Compliance Frameworks</p>
            </div>
            <div className="landing-page__stat">
              <h4>100+</h4>
              <p>Policy Templates</p>
            </div>
            <div className="landing-page__stat">
              <h4>50+</h4>
              <p>Countries Supported</p>
            </div>
          </div>
        </Column>
      </Grid>
    </div>
  );
}

export default LandingPage;

// Made with Bob
