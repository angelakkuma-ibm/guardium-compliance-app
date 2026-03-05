import React, { useState } from 'react';
import {
  Grid,
  Column,
  Button,
  Breadcrumb,
  BreadcrumbItem,
  InlineNotification,
  ProgressBar,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Tag
} from '@carbon/react';
import { ArrowRight, Checkmark, Renew } from '@carbon/icons-react';
import { Link } from 'react-router-dom';
import './UsageBilling.scss';

const UsageBilling = () => {
  const [selectedPlan, setSelectedPlan] = useState('12-month');

  // Database inventory data
  const databaseInventory = [
    {
      type: 'Aurora MySQL',
      icon: 'Au',
      iconColor: '#ff832b',
      count: '2 clusters',
      rule: '1 Asset = 1 Cluster',
      assets: 2,
      gdpAnnual: '$3,816',
      gdpMonthly: '$636'
    },
    {
      type: 'Aurora PostgreSQL',
      icon: 'Au',
      iconColor: '#0f62fe',
      count: '2 clusters',
      rule: '1 Asset = 1 Cluster',
      assets: 2,
      gdpAnnual: '$3,816',
      gdpMonthly: '$636'
    },
    {
      type: 'PostgreSQL (RDS)',
      icon: 'PG',
      iconColor: '#0f62fe',
      count: '8 instances',
      rule: '1 Asset = 1 Instance',
      assets: 8,
      gdpAnnual: '$3,816',
      gdpMonthly: '$636'
    },
    {
      type: 'MySQL (RDS)',
      icon: 'My',
      iconColor: '#ff832b',
      count: '2 instances',
      rule: '1 Asset = 1 Instance',
      assets: 2,
      gdpAnnual: '$3,816',
      gdpMonthly: '$636'
    },
    {
      type: 'DynamoDB',
      icon: 'Dy',
      iconColor: '#0f62fe',
      count: '2 instances',
      rule: '1 Asset = 1 Instance',
      assets: 2,
      gdpAnnual: '$3,816',
      gdpMonthly: '$636'
    },
    {
      type: 'ElastiCache Redis',
      icon: 'Re',
      iconColor: '#da1e28',
      count: '1 instance (3 nodes)',
      rule: '1 Asset = 3 Nodes',
      assets: 1,
      gdpAnnual: '$3,816',
      gdpMonthly: '$636'
    }
  ];

  const totalAssets = 17;
  const annualTotal = 64872;
  const monthlyTotal = 10812;

  // Pricing plans
  const dataProtectionPrice = selectedPlan === '12-month' ? 64872 : 70696;
  const vulnerabilityPrice = selectedPlan === '12-month' ? 10812 : 11772;
  const totalPrice = dataProtectionPrice + vulnerabilityPrice;
  const savings = selectedPlan === '12-month' ? 75684 : 0;

  const dataProtectionMonthly = Math.round(dataProtectionPrice / 12);
  const vulnerabilityMonthly = Math.round(vulnerabilityPrice / 12);

  return (
    <div className="usage-billing-page">
      {/* Breadcrumb */}
      <Grid>
        <Column lg={16}>
          <Breadcrumb>
            <BreadcrumbItem>
              <Link to="/">Welcome</Link>
            </BreadcrumbItem>
            <BreadcrumbItem isCurrentPage>Usage & Billing</BreadcrumbItem>
          </Breadcrumb>
        </Column>
      </Grid>

      {/* Page Header */}
      <Grid>
        <Column lg={16}>
          <h1 className="page-title">Usage & Billing</h1>
        </Column>
      </Grid>

      {/* Trial Banner */}
      <Grid>
        <Column lg={16}>
          <div className="trial-banner">
            <div className="trial-info">
              <strong>Trial — 29 days remaining</strong>
              <span> · You're on a free 30-day trial. Subscribe before Day 30 to avoid service interruption.</span>
            </div>
            <div className="trial-progress">
              <ProgressBar
                label="Day 1 of 30"
                value={1}
                max={30}
                size="sm"
              />
            </div>
          </div>
        </Column>
      </Grid>

      {/* Database Inventory Section */}
      <Grid>
        <Column lg={16}>
          <div className="section-header">
            <h2>Your Database Inventory — Asset Calculation</h2>
            <p>Pricing is based on <strong>assets</strong>, not raw database count. Asset mapping is determined by database type per the IBM Guardium Asset Guidance.</p>
          </div>
        </Column>
      </Grid>

      <Grid>
        <Column lg={16}>
          <div className="inventory-card">
            <div className="inventory-header">
              <h3>24 DATABASES DISCOVERED · ASSET MAPPING APPLIED AUTOMATICALLY</h3>
              <a href="#" className="details-link">BASED ON GDPGVAASSETGUIDANCE · DETAILS TAB</a>
            </div>
            
            <div className="inventory-table">
              <div className="table-header">
                <div className="col-type">DATABASE TYPE</div>
                <div className="col-count">COUNT IN INVENTORY</div>
                <div className="col-rule">ASSET MAPPING RULE</div>
                <div className="col-assets">ASSETS</div>
                <div className="col-annual">GDP ANNUAL (PER ASSET)</div>
                <div className="col-monthly">GDP MONTHLY (PER ASSET)</div>
              </div>
              
              {databaseInventory.map((db, index) => (
                <div key={index} className="table-row">
                  <div className="col-type">
                    <div className="db-icon" style={{ backgroundColor: db.iconColor }}>
                      {db.icon}
                    </div>
                    <span>{db.type}</span>
                  </div>
                  <div className="col-count">{db.count}</div>
                  <div className="col-rule">{db.rule}</div>
                  <div className="col-assets">{db.assets}</div>
                  <div className="col-annual">{db.gdpAnnual}</div>
                  <div className="col-monthly">{db.gdpMonthly}</div>
                </div>
              ))}
              
              <div className="table-footer">
                <div className="footer-label">Total Billable Assets</div>
                <div className="footer-value">{totalAssets} assets</div>
                <div className="footer-annual">${annualTotal.toLocaleString()} / yr</div>
                <div className="footer-monthly">${monthlyTotal.toLocaleString()} / mo</div>
              </div>
            </div>
          </div>
        </Column>
      </Grid>

      {/* Choose Your Plan Section */}
      <Grid>
        <Column lg={16}>
          <div className="section-header">
            <h2>Choose Your Plan</h2>
            <p>Select the product and billing term that fits your needs. Pricing is calculated from your {totalAssets} billable assets above.</p>
          </div>
        </Column>
      </Grid>

      {/* Plan Tabs */}
      <Grid>
        <Column lg={16}>
          <Tabs selectedIndex={selectedPlan === '12-month' ? 0 : 1} onChange={(e) => setSelectedPlan(e.selectedIndex === 0 ? '12-month' : 'monthly')}>
            <TabList aria-label="Billing plan tabs">
              <Tab>12-Month Contract</Tab>
              <Tab>Monthly Subscription</Tab>
            </TabList>
            <TabPanels>
              <TabPanel>
                <Grid narrow className="pricing-grid">
                  {/* Data Protection Card */}
                  <Column sm={4} md={8} lg={8}>
                    <div className="pricing-card">
                      <div className="card-header">
                        <Tag type="blue" size="sm">Data Protection</Tag>
                        <Tag type="green" size="sm">Save 50% vs monthly</Tag>
                      </div>
                      <h3>Guardium Data Protection</h3>
                      <p className="card-description">Continuous monitoring, compliance reporting, and audit trail for all your databases.</p>
                      
                      <div className="price-display">
                        <div className="price-amount">${dataProtectionPrice.toLocaleString()}</div>
                        <div className="price-details">
                          <div>/ year · billed annually via AWS Marketplace</div>
                          <div>{totalAssets} assets × $3,816 / asset / year</div>
                          <div>= ${dataProtectionMonthly.toLocaleString()} / month effective rate</div>
                          <div className="savings-text">
                            <Checkmark size={16} /> Save ${(dataProtectionPrice * 0.1).toLocaleString()} vs monthly billing
                          </div>
                        </div>
                      </div>

                      <div className="features-list">
                        <div className="feature-item">
                          <Checkmark size={16} />
                          <span>Real-time database activity monitoring</span>
                        </div>
                        <div className="feature-item">
                          <Checkmark size={16} />
                          <span>Compliance reports (GDPR, PCI, HIPAA, SOX)</span>
                        </div>
                        <div className="feature-item">
                          <Checkmark size={16} />
                          <span>Automated policy enforcement</span>
                        </div>
                        <div className="feature-item">
                          <Checkmark size={16} />
                          <span>Audit trail & forensics</span>
                        </div>
                        <div className="feature-item">
                          <Checkmark size={16} />
                          <span>Billed through your AWS account</span>
                        </div>
                      </div>

                      <Button kind="primary" size="lg" className="subscribe-button">
                        Subscribe via AWS Marketplace
                      </Button>
                    </div>
                  </Column>

                  {/* Vulnerability Assessment Card */}
                  <Column sm={4} md={8} lg={8}>
                    <div className="pricing-card">
                      <div className="card-header">
                        <Tag type="purple" size="sm">Vulnerability Assessment</Tag>
                        <Tag type="green" size="sm">Save 50% vs monthly</Tag>
                      </div>
                      <h3>Guardium Vulnerability Assessment</h3>
                      <p className="card-description">Automated vulnerability scanning and risk assessment for your database infrastructure.</p>
                      
                      <div className="price-display">
                        <div className="price-amount">${vulnerabilityPrice.toLocaleString()}</div>
                        <div className="price-details">
                          <div>/ year · billed annually via AWS Marketplace</div>
                          <div>{totalAssets} assets × $636 / 2 assets / year</div>
                          <div>= ${vulnerabilityMonthly.toLocaleString()} / month effective rate</div>
                          <div className="savings-text">
                            <Checkmark size={16} /> Save ${(vulnerabilityPrice * 0.1).toLocaleString()} vs monthly billing
                          </div>
                        </div>
                      </div>

                      <div className="features-list">
                        <div className="feature-item">
                          <Checkmark size={16} />
                          <span>Automated vulnerability scanning</span>
                        </div>
                        <div className="feature-item">
                          <Checkmark size={16} />
                          <span>CVE database integration</span>
                        </div>
                        <div className="feature-item">
                          <Checkmark size={16} />
                          <span>Risk scoring and prioritization</span>
                        </div>
                        <div className="feature-item">
                          <Checkmark size={16} />
                          <span>Remediation guidance</span>
                        </div>
                        <div className="feature-item">
                          <Checkmark size={16} />
                          <span>Billed through your AWS account</span>
                        </div>
                      </div>

                      <Button kind="secondary" size="lg" className="subscribe-button">
                        Subscribe via AWS Marketplace
                      </Button>
                    </div>
                  </Column>
                </Grid>
              </TabPanel>
              <TabPanel>
                <p>Monthly subscription pricing coming soon...</p>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Column>
      </Grid>

      {/* Cost Summary */}
      <Grid>
        <Column lg={16}>
          <div className="cost-summary">
            <h3>Cost Summary</h3>
            <div className="summary-row">
              <span>Guardium Data Protection · {totalAssets} assets × $3,816</span>
              <span className="summary-price">${dataProtectionPrice.toLocaleString()} / yr</span>
            </div>
            <div className="summary-row">
              <span>Guardium Vulnerability Assessment · {totalAssets} assets × $636</span>
              <span className="summary-price">${vulnerabilityPrice.toLocaleString()} / yr</span>
            </div>
            <div className="summary-total">
              <span>Total (both products)</span>
              <span className="total-price">${totalPrice.toLocaleString()} / yr</span>
            </div>
            {selectedPlan === '12-month' && (
              <div className="savings-banner">
                <Renew size={16} />
                <span>12-month contract saves you ${savings.toLocaleString()} compared to monthly billing</span>
              </div>
            )}
          </div>
        </Column>
      </Grid>

      {/* Billing Info */}
      <Grid>
        <Column lg={16}>
          <InlineNotification
            kind="info"
            title="Billed through AWS Marketplace"
            subtitle="GDP charges will appear as a line item on your existing AWS bill. You can use your AWS committed spend (EDP/ELA) toward this subscription. No separate IBM invoice. Managed entirely through your AWS account."
            hideCloseButton
            lowContrast
          />
          <p className="footer-note">Powered by SAGA 1.5 · AWS Marketplace Metering Service · Hourly usage reporting</p>
        </Column>
      </Grid>
    </div>
  );
};

export default UsageBilling;

// Made with Bob