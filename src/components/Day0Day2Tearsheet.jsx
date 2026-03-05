import React, { useState } from 'react';
import { Tearsheet } from '@carbon/ibm-products';
import {
  Grid,
  Column,
  Button,
  Toggle,
  Tag
} from '@carbon/react';
import { Download, Add } from '@carbon/icons-react';
import './Day0Day2Tearsheet.scss';

const Day0Day2Tearsheet = ({ open, onClose }) => {
  const [activeTab, setActiveTab] = useState('day0');
  const [discoveryEnabled, setDiscoveryEnabled] = useState(false);

  return (
    <Tearsheet
      open={open}
      onClose={onClose}
      title="Guardium Quick Start - Immediate ROI"
      description="Get started with Guardium in less than 60 minutes"
      size="wide"
      className="day0-day2-tearsheet"
    >
      {/* Trial Banner */}
      <div className="trial-banner">
        <div className="trial-info">
          <Tag type="purple" size="sm">TRIAL</Tag>
          <span className="trial-text">
            <strong>14 days remaining</strong> in your Guardium trial
          </span>
        </div>
        <div className="trial-actions">
          <Button kind="ghost" size="sm">Learn More</Button>
          <Button kind="primary" size="sm">Upgrade Now</Button>
        </div>
      </div>

      {/* Day Toggle Tabs */}
      <div className="day-tabs">
        <button
          className={`day-tab ${activeTab === 'day0' ? 'active' : ''}`}
          onClick={() => setActiveTab('day0')}
        >
          Day 0 - Immediate Value
        </button>
        <button
          className={`day-tab ${activeTab === 'day2' ? 'active' : ''}`}
          onClick={() => setActiveTab('day2')}
        >
          Day 2 - Continuous Discovery
        </button>
      </div>

      {/* Day 0 Content */}
      {activeTab === 'day0' && (
        <div className="day-content">
          {/* Hero Section */}
          <Grid className="hero-section">
            <Column sm={4} md={8} lg={16}>
              <h3>Welcome! Your Dashboard is Ready</h3>
              <p>In less than 60 minutes, you have immediate ROI with fully populated compliance reports and shadow IT discovery</p>
              <div className="hero-stats">
                <div className="hero-stat">
                  <div className="hero-stat-value">9</div>
                  <div className="hero-stat-label">Compliance Reports Ready</div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-value">12</div>
                  <div className="hero-stat-label">Unmanaged DBs Discovered</div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-value">{'<60min'}</div>
                  <div className="hero-stat-label">Time to Value</div>
                </div>
              </div>
            </Column>
          </Grid>

          {/* Compliance Reports Section */}
          <Grid className="section">
            <Column sm={4} md={8} lg={16}>
              <h4>✓ Compliance Readiness: PCI-DSS Reports</h4>
              <p className="section-description">
                All 9 PCI-DSS compliance reports are fully populated and ready to download. You're audit-ready on Day 0.
              </p>
              
              <div className="report-list">
                <div className="report-item">
                  <div className="report-info">
                    <h6>PCI-DSS Requirement 10.2 - Audit Trail</h6>
                    <p>All user access to cardholder data logged • Last updated: 2 hours ago</p>
                  </div>
                  <Button
                    kind="ghost"
                    size="sm"
                    renderIcon={Download}
                  >
                    Download PDF
                  </Button>
                </div>
                <div className="report-item">
                  <div className="report-info">
                    <h6>PCI-DSS Requirement 10.3 - Event Details</h6>
                    <p>Complete event logging with user identification • Last updated: 2 hours ago</p>
                  </div>
                  <Button
                    kind="ghost"
                    size="sm"
                    renderIcon={Download}
                  >
                    Download PDF
                  </Button>
                </div>
                <div className="report-item">
                  <div className="report-info">
                    <h6>PCI-DSS Requirement 8.2 - User Authentication</h6>
                    <p>Multi-factor authentication compliance verified • Last updated: 2 hours ago</p>
                  </div>
                  <Button
                    kind="ghost"
                    size="sm"
                    renderIcon={Download}
                  >
                    Download PDF
                  </Button>
                </div>
                <div className="report-item">
                  <div className="report-info">
                    <h6>PCI-DSS Requirement 8.5 - Access Control</h6>
                    <p>Privileged access monitoring and controls • Last updated: 2 hours ago</p>
                  </div>
                  <Button
                    kind="ghost"
                    size="sm"
                    renderIcon={Download}
                  >
                    Download PDF
                  </Button>
                </div>
                <div className="report-item highlight">
                  <div className="report-info">
                    <h6>View All 9 Reports</h6>
                    <p>Complete PCI-DSS compliance report package</p>
                  </div>
                  <Button kind="primary" size="sm">
                    Download All Reports
                  </Button>
                </div>
              </div>
            </Column>
          </Grid>

          {/* Shadow IT Discovery Section */}
          <Grid className="section">
            <Column sm={4} md={8} lg={16}>
              <h4>✓ Shadow IT Discovery: Unmanaged AWS Databases</h4>
              <p className="section-description">
                Discovered 12 unprotected AWS databases in your service catalog that were not being monitored.
              </p>
            </Column>
          </Grid>

          <Grid narrow className="stats-grid">
            <Column sm={4} md={2} lg={4}>
              <div className="stat-card">
                <div className="stat-value">12</div>
                <div className="stat-label">Unmanaged Databases</div>
              </div>
            </Column>
            <Column sm={4} md={2} lg={4}>
              <div className="stat-card">
                <div className="stat-value">3</div>
                <div className="stat-label">Critical Risk</div>
              </div>
            </Column>
            <Column sm={4} md={2} lg={4}>
              <div className="stat-card">
                <div className="stat-value">5</div>
                <div className="stat-label">High Risk</div>
              </div>
            </Column>
            <Column sm={4} md={2} lg={4}>
              <div className="stat-card">
                <div className="stat-value">4</div>
                <div className="stat-label">Medium Risk</div>
              </div>
            </Column>
          </Grid>

          <Grid className="section">
            <Column sm={4} md={8} lg={16}>
              <div className="db-list">
                <div className="db-item">
                  <div className="db-info">
                    <h6>prod-customer-db-01.us-east-1.rds.amazonaws.com</h6>
                    <div className="db-meta">
                      <span>PostgreSQL 14.2</span>
                      <span>•</span>
                      <span>us-east-1</span>
                      <span>•</span>
                      <Tag type="red" size="sm">Critical Risk</Tag>
                    </div>
                  </div>
                  <Button
                    kind="secondary"
                    size="sm"
                    renderIcon={Add}
                  >
                    Add to Monitoring
                  </Button>
                </div>
                <div className="db-item">
                  <div className="db-info">
                    <h6>analytics-warehouse-prod.us-west-2.rds.amazonaws.com</h6>
                    <div className="db-meta">
                      <span>MySQL 8.0</span>
                      <span>•</span>
                      <span>us-west-2</span>
                      <span>•</span>
                      <Tag type="red" size="sm">Critical Risk</Tag>
                    </div>
                  </div>
                  <Button
                    kind="secondary"
                    size="sm"
                    renderIcon={Add}
                  >
                    Add to Monitoring
                  </Button>
                </div>
                <div className="db-item">
                  <div className="db-info">
                    <h6>payment-processing-db.eu-west-1.rds.amazonaws.com</h6>
                    <div className="db-meta">
                      <span>PostgreSQL 13.7</span>
                      <span>•</span>
                      <span>eu-west-1</span>
                      <span>•</span>
                      <Tag type="red" size="sm">Critical Risk</Tag>
                    </div>
                  </div>
                  <Button
                    kind="secondary"
                    size="sm"
                    renderIcon={Add}
                  >
                    Add to Monitoring
                  </Button>
                </div>
                <div className="db-item highlight">
                  <div className="db-info">
                    <h6>View All 12 Unmanaged Databases</h6>
                    <p>Complete list of discovered shadow IT databases</p>
                  </div>
                  <Button kind="primary" size="sm">
                    View Full Report
                  </Button>
                </div>
              </div>
            </Column>
          </Grid>
        </div>
      )}

      {/* Day 2 Content */}
      {activeTab === 'day2' && (
        <div className="day-content">
          {/* Hero Section */}
          <Grid className="hero-section">
            <Column sm={4} md={8} lg={16}>
              <h3>Day 2: Always-On Cloud Discovery</h3>
              <p>The cloud changes daily. Enable continuous discovery to maintain compliance as new instances are spun up.</p>
            </Column>
          </Grid>

          {/* Customer Quote */}
          <Grid>
            <Column sm={4} md={8} lg={16}>
              <div className="quote">
                "Day 0 got us compliant. But the cloud changes daily. We need always-on visibility so newly spun-up instances don't push us out of compliance tomorrow."
              </div>
            </Column>
          </Grid>

          {/* Toggle Section */}
          <Grid>
            <Column sm={4} md={8} lg={16}>
              <div className="toggle-section">
                <div className="toggle-header">
                  <h4>Enable Continuous Cloud Discovery</h4>
                  <Toggle
                    id="cloud-discovery-toggle"
                    labelText=""
                    toggled={discoveryEnabled}
                    onToggle={(checked) => setDiscoveryEnabled(checked)}
                  />
                </div>
                <p className="toggle-description">
                  Automatically discover and monitor new cloud databases as they're created. Guardium will continuously scan your AWS environment and alert you to any unmonitored instances, keeping you compliant 24/7.
                </p>
              </div>
            </Column>
          </Grid>

          {/* Benefits Section */}
          <Grid className="section">
            <Column sm={4} md={8} lg={16}>
              <h4>What You Get with Continuous Discovery</h4>
            </Column>
          </Grid>

          <Grid narrow className="benefits-grid">
            <Column sm={4} md={4} lg={5}>
              <div className="benefit-card">
                <Tag type="green" size="sm">Always-On</Tag>
                <h5>Automatic Detection</h5>
                <p>New databases are discovered within minutes of being created, ensuring no blind spots in your security posture.</p>
              </div>
            </Column>
            <Column sm={4} md={4} lg={5}>
              <div className="benefit-card">
                <Tag type="green" size="sm">Proactive</Tag>
                <h5>Instant Alerts</h5>
                <p>Get notified immediately when unmonitored databases are detected, before they become compliance risks.</p>
              </div>
            </Column>
            <Column sm={4} md={4} lg={6}>
              <div className="benefit-card">
                <Tag type="green" size="sm">Compliant</Tag>
                <h5>Continuous Compliance</h5>
                <p>Maintain audit-ready status even as your cloud infrastructure evolves and scales.</p>
              </div>
            </Column>
          </Grid>

          {/* Discovery Results (shown when toggle is enabled) */}
          {discoveryEnabled && (
            <>
              <Grid className="section">
                <Column sm={4} md={8} lg={16}>
                  <h4>Recent Discoveries (Last 24 Hours)</h4>
                </Column>
              </Grid>

              <Grid narrow className="stats-grid">
                <Column sm={4} md={2} lg={4}>
                  <div className="stat-card">
                    <div className="stat-value">7</div>
                    <div className="stat-label">New Databases Found</div>
                  </div>
                </Column>
                <Column sm={4} md={2} lg={4}>
                  <div className="stat-card">
                    <div className="stat-value">5</div>
                    <div className="stat-label">Auto-Added to Monitoring</div>
                  </div>
                </Column>
                <Column sm={4} md={2} lg={4}>
                  <div className="stat-card">
                    <div className="stat-value">2</div>
                    <div className="stat-label">Pending Review</div>
                  </div>
                </Column>
                <Column sm={4} md={2} lg={4}>
                  <div className="stat-card">
                    <div className="stat-value">100%</div>
                    <div className="stat-label">Compliance Coverage</div>
                  </div>
                </Column>
              </Grid>

              <Grid className="section">
                <Column sm={4} md={8} lg={16}>
                  <div className="db-list">
                    <div className="db-item">
                      <div className="db-info">
                        <h6>dev-test-db-staging.us-east-1.rds.amazonaws.com</h6>
                        <div className="db-meta">
                          <span>PostgreSQL 15.1</span>
                          <span>•</span>
                          <span>us-east-1</span>
                          <span>•</span>
                          <span>Discovered 2 hours ago</span>
                          <span>•</span>
                          <Tag type="green" size="sm">Monitored</Tag>
                        </div>
                      </div>
                    </div>
                    <div className="db-item">
                      <div className="db-info">
                        <h6>mobile-app-cache-prod.us-west-2.rds.amazonaws.com</h6>
                        <div className="db-meta">
                          <span>Redis 7.0</span>
                          <span>•</span>
                          <span>us-west-2</span>
                          <span>•</span>
                          <span>Discovered 5 hours ago</span>
                          <span>•</span>
                          <Tag type="green" size="sm">Monitored</Tag>
                        </div>
                      </div>
                    </div>
                    <div className="db-item">
                      <div className="db-info">
                        <h6>reporting-db-temp.eu-central-1.rds.amazonaws.com</h6>
                        <div className="db-meta">
                          <span>MySQL 8.0</span>
                          <span>•</span>
                          <span>eu-central-1</span>
                          <span>•</span>
                          <span>Discovered 8 hours ago</span>
                          <span>•</span>
                          <Tag type="blue" size="sm">Pending Review</Tag>
                        </div>
                      </div>
                      <Button
                        kind="secondary"
                        size="sm"
                        renderIcon={Add}
                      >
                        Add to Monitoring
                      </Button>
                    </div>
                  </div>
                </Column>
              </Grid>
            </>
          )}

          {/* Configuration Section */}
          <Grid className="section">
            <Column sm={4} md={8} lg={16}>
              <h4>Discovery Configuration</h4>
            </Column>
          </Grid>

          <Grid narrow className="config-grid">
            <Column sm={4} md={4} lg={5}>
              <div className="config-card">
                <h5>Scan Frequency</h5>
                <p>Continuous (every 15 minutes)</p>
                <Button kind="ghost" size="sm">Configure</Button>
              </div>
            </Column>
            <Column sm={4} md={4} lg={5}>
              <div className="config-card">
                <h5>AWS Regions</h5>
                <p>5 regions monitored (us-east-1, us-west-2, eu-west-1, eu-central-1, ap-southeast-1)</p>
                <Button kind="ghost" size="sm">Manage Regions</Button>
              </div>
            </Column>
            <Column sm={4} md={4} lg={6}>
              <div className="config-card">
                <h5>Auto-Monitoring Rules</h5>
                <p>Production databases auto-added, dev/test require approval</p>
                <Button kind="ghost" size="sm">Edit Rules</Button>
              </div>
            </Column>
          </Grid>
        </div>
      )}
    </Tearsheet>
  );
};

export default Day0Day2Tearsheet;

// Made with Bob
