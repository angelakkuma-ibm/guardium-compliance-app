import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Grid,
  Column,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Button,
  DataTable,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
  TableToolbar,
  TableToolbarContent,
  TableToolbarSearch,
  Checkbox,
  Tag,
  Tile
} from '@carbon/react';
import {
  Add,
  Subtract,
  Renew,
  Download,
  Filter,
  Edit,
  Checkmark,
  WarningAlt,
  Settings,
  Time,
  Rocket,
  Close,
  ChartBubble,
  DocumentTasks,
  DataBase,
  ArrowRight
} from '@carbon/icons-react';
import ComplianceSetupWizard from '../components/ComplianceSetupWizard';
import './ComplianceMonitoring.scss';

const ComplianceMonitoring = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [tearsheetOpen, setTearsheetOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  
  // Trial countdown - 30 days
  const trialDaysRemaining = 30;

  // Database stats
  const databaseStats = [
    { label: 'Known databases', value: '24' },
    { label: 'Configured databases', value: '11' },
    { label: 'Unconfigured databases', value: '13' }
  ];

  // Compliance policy stats
  const policyStats = [
    { label: 'PCI', value: '2' },
    { label: 'NIST', value: '4' },
    { label: 'DORA', value: '3' },
    { label: 'NERC', value: '3' },
    { label: 'LGPD', value: '4' },
    { label: 'SOX', value: '3' },
    { label: 'GDPR', value: '5' }
  ];

  // Database table data
  const databaseHeaders = [
    { key: 'instanceName', header: 'Instance name' },
    { key: 'databaseName', header: 'Database name' },
    { key: 'type', header: 'Type' },
    { key: 'hostName', header: 'Host name' },
    { key: 'ipAddress', header: 'IP address' },
    { key: 'port', header: 'Port' }
  ];

  const databaseRows = [
    {
      id: '1',
      instanceName: '9.30.24.66:8.4.0',
      databaseName: 'GUARDIUM_QA',
      type: 'MYSQL',
      hostName: 'dbServerRHEL81.fyre.ibm.com',
      ipAddress: '9.30.24.66',
      port: '3306'
    },
    {
      id: '2',
      instanceName: '',
      databaseName: '',
      type: 'MYSQL',
      hostName: 'sys-auto-rh7x64-db02.svl.ibm.com',
      ipAddress: '9.46.227.165',
      port: '3306'
    },
    {
      id: '3',
      instanceName: 'ON9CDBSE',
      databaseName: 'ON9CDBSE@ON9CDBSE',
      type: 'ORACLE',
      hostName: 'DBSERVERRHEL81.FYRE.IBM.COM',
      ipAddress: '9.30.24.66',
      port: '1521'
    },
    {
      id: '4',
      instanceName: 'ON9PUCOR',
      databaseName: 'ON9PUCOR',
      type: 'ORACLE',
      hostName: 'UC-ORACLE-AEST1.FYRE.IBM.COM',
      ipAddress: '10.11.9.243',
      port: '1521'
    },
    {
      id: '5',
      instanceName: 'ON9CORAC',
      databaseName: 'ON9CORAC',
      type: 'ORACLE',
      hostName: 'ORACLE-CDB11.FYRE.IBM.COM',
      ipAddress: '10.11.93.50',
      port: '1521'
    },
    {
      id: '6',
      instanceName: 'ON9PORA1',
      databaseName: 'ON9CORAC',
      type: 'ORACLE',
      hostName: 'ORACLE-CDB11.FYRE.IBM.COM',
      ipAddress: '10.11.93.50',
      port: '1521'
    },
    {
      id: '7',
      instanceName: 'ON9PORA3',
      databaseName: 'ON9CORAC',
      type: 'ORACLE',
      hostName: 'ORACLE-CDB11.FYRE.IBM.COM',
      ipAddress: '10.11.93.50',
      port: '1521'
    },
    {
      id: '8',
      instanceName: 'ON9PORA5',
      databaseName: 'ON9CORAC',
      type: 'ORACLE',
      hostName: 'ORACLE-CDB11.FYRE.IBM.COM',
      ipAddress: '10.11.93.50',
      port: '1521'
    }
  ];

  // Compliance cards data
  const complianceCards = [
    {
      id: 'nerc',
      title: 'North American Electric Reliability Corporation (NERC)',
      status: 'error',
      message: 'Databases are not associated with the policy',
      monitoring: true,
      lastCaptured: '2025-12-18 23:41:36',
      features: ['Sensitive objects', 'Applications (Client IP)', 'Users'],
      updated: '2026-02-06 10:21:55'
    },
    {
      id: 'sox',
      title: 'Sarbanes-Oxley Compliance (SOX)',
      status: 'warning',
      message: 'Databases without monitoring agents installed: 1',
      monitoring: true,
      features: [],
      updated: ''
    },
    {
      id: 'pci',
      title: 'Payment Card Industry Data Security Standard (PCI)',
      status: 'warning',
      message: 'Databases without monitoring agents installed: 2',
      monitoring: true,
      features: [],
      updated: ''
    }
  ];

  return (
    <div className="compliance-monitoring-page">
      {/* Trial Banner */}
      {showBanner && (
        <div className="trial-banner">
          <Grid>
            <Column sm={4} md={8} lg={16}>
              <div className="banner-content">
                <div className="banner-left">
                  <Time size={24} className="banner-icon" />
                  <div className="banner-text">
                    <div className="banner-title">
                      <strong>Trial Period:</strong> {trialDaysRemaining} days remaining
                    </div>
                    <div className="banner-subtitle">
                      Get full compliance visibility in under 60 minutes
                    </div>
                  </div>
                </div>
                <div className="banner-right">
                  <Button
                    kind="tertiary"
                    size="sm"
                    renderIcon={ArrowRight}
                    as={Link}
                    to="/usage-billing"
                  >
                    View Pricing
                  </Button>
                  <Button
                    kind="ghost"
                    size="sm"
                    renderIcon={Close}
                    iconDescription="Dismiss banner"
                    hasIconOnly
                    onClick={() => setShowBanner(false)}
                  />
                </div>
              </div>
            </Column>
          </Grid>
        </div>
      )}

      {/* Page Header with Setup Button */}
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <div className="page-header">
            <div className="header-left">
              <h1>Compliance Monitoring</h1>
              <p className="header-subtitle">
                Help meet compliance standards by quickly installing policies, populating groups,
                and running reports for monitoring database activity.
              </p>
            </div>
            <div className="header-actions">
              <Button
                kind="primary"
                size="md"
                renderIcon={Add}
                onClick={() => setTearsheetOpen(true)}
              >
                Set up compliance monitoring
              </Button>
              <Button
                kind="ghost"
                size="sm"
                renderIcon={Settings}
                iconDescription="Settings"
                hasIconOnly
              />
              <Button
                kind="ghost"
                size="sm"
                renderIcon={Filter}
                iconDescription="Filter"
                hasIconOnly
              />
            </div>
          </div>
        </Column>
      </Grid>

      {/* Get Started Section */}
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <div className="get-started-section">
            <h2>Get Started with Your Compliance Monitoring</h2>
            <p className="section-subtitle">Explore what we've set up for you. Click any card to dive deeper.</p>
          </div>
        </Column>
      </Grid>

      <Grid narrow>
        {/* Compliance Reports Card */}
        <Column sm={4} md={4} lg={8}>
          <Tile className="get-started-card">
            <div className="card-icon-wrapper">
              <DocumentTasks size={32} />
            </div>
            <h3>Compliance Reports</h3>
            <p className="card-description">
              View 9 pre-configured compliance reports tailored to your selected regulation
            </p>
            <div className="report-list">
              <div className="report-item">
                <Checkmark size={16} className="check-icon" />
                <span>All Activities Report</span>
                <Tag size="sm" type="green">Ready</Tag>
              </div>
              <div className="report-item">
                <Checkmark size={16} className="check-icon" />
                <span>Access to Sensitive Objects</span>
                <Tag size="sm" type="green">Ready</Tag>
              </div>
              <div className="report-item">
                <Checkmark size={16} className="check-icon" />
                <span>DB Sessions per User</span>
                <Tag size="sm" type="green">Ready</Tag>
              </div>
              <div className="more-items">+6 more reports</div>
            </div>
            <Button
              kind="primary"
              size="md"
              renderIcon={ArrowRight}
              className="card-action-button"
            >
              View All Reports
            </Button>
          </Tile>
        </Column>

        {/* Monitored Databases Card */}
        <Column sm={4} md={4} lg={8}>
          <Tile className="get-started-card">
            <div className="card-icon-wrapper">
              <DataBase size={32} />
            </div>
            <h3>Monitored Databases</h3>
            <p className="card-description">
              <strong>3 of 11 databases</strong> in your AWS environment are being actively monitored
            </p>
            <div className="database-list">
              <div className="database-item">
                <div className="db-badge mysql">MySQL</div>
                <div className="db-info">
                  <div className="db-name">aurora-mysql-s3sqs</div>
                  <div className="db-region">us-east-1</div>
                </div>
                <div className="db-status active"></div>
              </div>
              <div className="database-item">
                <div className="db-badge postgres">PG</div>
                <div className="db-info">
                  <div className="db-name">database-1</div>
                  <div className="db-region">us-east-1</div>
                </div>
                <div className="db-status active"></div>
              </div>
              <div className="database-item">
                <div className="db-badge postgres">PG</div>
                <div className="db-info">
                  <div className="db-name">database-1</div>
                  <div className="db-region">us-west-1</div>
                </div>
                <div className="db-status active"></div>
              </div>
              <div className="more-items">
                + 8 more databases discovered · <Link href="#">Connect them now</Link>
              </div>
            </div>
            <Button
              kind="primary"
              size="md"
              renderIcon={ArrowRight}
              className="card-action-button"
            >
              View All Databases
            </Button>
          </Tile>
        </Column>
      </Grid>

      {/* Database Stats Section */}
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <div className="stats-section">
            <h2 className="stats-section-title">Databases</h2>
            <div className="stats-bar database-stats">
              {databaseStats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-value">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>
        </Column>
      </Grid>

      {/* Compliance Policy Stats Section */}
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <div className="stats-section">
            <h2 className="stats-section-title">Compliance Policies</h2>
            <div className="stats-bar policy-stats">
              {policyStats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-value">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>
        </Column>
      </Grid>

      {/* Frameworks and Recommendations Section */}
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <Tile className="frameworks-card">
            <div className="frameworks-header">
              <div className="frameworks-title">
                <ChartBubble size={24} />
                <h3>View Frameworks and Recommendations</h3>
              </div>
              <Button
                kind="tertiary"
                size="sm"
                onClick={() => window.location.href = '/frameworks'}
              >
                Explore Frameworks
              </Button>
            </div>
            <p>
              Discover compliance frameworks tailored to your industry and get personalized
              recommendations for improving your compliance posture.
            </p>
          </Tile>
        </Column>
      </Grid>

      {/* Tabs Section */}
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <Tabs selectedIndex={selectedTab} onChange={({ selectedIndex }) => setSelectedTab(selectedIndex)}>
            <TabList aria-label="Compliance monitoring tabs">
              <Tab>Databases</Tab>
              <Tab>Applications</Tab>
              <Tab>Compliance summary</Tab>
              <Tab>Application Summary</Tab>
            </TabList>
            <TabPanels>
              {/* Databases Tab */}
              <TabPanel>
                <div className="tab-content">
                  {/* Database Table */}
                  <div className="database-table-section">
                    <DataTable rows={databaseRows} headers={databaseHeaders}>
                      {({
                        rows,
                        headers,
                        getHeaderProps,
                        getRowProps,
                        getTableProps,
                        getTableContainerProps,
                        getToolbarProps,
                        onInputChange
                      }) => (
                        <TableContainer
                          title="Database properties"
                          {...getTableContainerProps()}
                        >
                          <TableToolbar {...getToolbarProps()}>
                            <TableToolbarContent>
                              <div className="toolbar-buttons">
                                <Button
                                  kind="ghost"
                                  size="sm"
                                  renderIcon={Add}
                                  iconDescription="Add"
                                  hasIconOnly
                                />
                                <Button
                                  kind="ghost"
                                  size="sm"
                                  renderIcon={Subtract}
                                  iconDescription="Remove"
                                  hasIconOnly
                                />
                                <Button
                                  kind="ghost"
                                  size="sm"
                                  renderIcon={Renew}
                                  iconDescription="Refresh"
                                  hasIconOnly
                                />
                                <span className="toolbar-divider">|</span>
                                <Button
                                  kind="ghost"
                                  size="sm"
                                  renderIcon={Download}
                                  iconDescription="Download"
                                  hasIconOnly
                                />
                              </div>
                              <div className="toolbar-options">
                                <Link href="#" className="toolbar-link">
                                  Configure monitoring
                                </Link>
                                <Link href="#" className="toolbar-link">
                                  Import from...
                                </Link>
                                <Link href="#" className="toolbar-link">
                                  Datasource actions
                                </Link>
                              </div>
                              <div className="toolbar-checkboxes">
                                <Checkbox
                                  labelText="Exclude configured databases"
                                  id="exclude-configured"
                                />
                                <Checkbox
                                  labelText="Show aliases"
                                  id="show-aliases"
                                />
                              </div>
                              <Button
                                kind="secondary"
                                size="sm"
                                renderIcon={Filter}
                              >
                                Filter
                              </Button>
                              <TableToolbarSearch
                                onChange={onInputChange}
                                placeholder="Search databases"
                              />
                            </TableToolbarContent>
                          </TableToolbar>
                          <Table {...getTableProps()}>
                            <TableHead>
                              <TableRow>
                                <TableHeader>
                                  <Checkbox
                                    id="select-all"
                                    labelText=""
                                    hideLabel
                                  />
                                </TableHeader>
                                {headers.map((header) => (
                                  <TableHeader {...getHeaderProps({ header })} key={header.key}>
                                    {header.header}
                                  </TableHeader>
                                ))}
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {rows.map((row) => (
                                <TableRow {...getRowProps({ row })} key={row.id}>
                                  <TableCell>
                                    <Checkbox
                                      id={`select-${row.id}`}
                                      labelText=""
                                      hideLabel
                                    />
                                  </TableCell>
                                  {row.cells.map((cell) => (
                                    <TableCell key={cell.id}>{cell.value}</TableCell>
                                  ))}
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                          <div className="table-footer">
                            <span>Total: {databaseRows.length} Selected: 0</span>
                          </div>
                        </TableContainer>
                      )}
                    </DataTable>
                  </div>
                </div>
              </TabPanel>

              {/* Applications Tab */}
              <TabPanel>
                <div className="tab-content">
                  <p>Applications content coming soon...</p>
                </div>
              </TabPanel>

              {/* Compliance Summary Tab */}
              <TabPanel>
                <div className="tab-content">
                  <Grid narrow>
                    {complianceCards.map((card) => (
                      <Column key={card.id} sm={4} md={4} lg={8}>
                        <Tile className="compliance-card">
                          <div className="card-header">
                            <h3>{card.title}</h3>
                            <Button
                              kind="ghost"
                              size="sm"
                              renderIcon={Edit}
                              iconDescription="Edit"
                              hasIconOnly
                            />
                          </div>
                          <div className="card-content">
                            {card.status === 'error' && (
                              <div className="status-message error">
                                <WarningAlt size={16} />
                                <span>{card.message}</span>
                                <Link href="#">Edit policy</Link>
                              </div>
                            )}
                            {card.status === 'warning' && (
                              <div className="status-message warning">
                                <WarningAlt size={16} />
                                <span>{card.message}</span>
                                <Link href="#">Deploy agents</Link>
                              </div>
                            )}
                            {card.monitoring && (
                              <div className="monitoring-status">
                                <Checkmark size={16} />
                                <span>Monitoring enabled</span>
                              </div>
                            )}
                            {card.lastCaptured && (
                              <div className="info-item">
                                <span>Traffic last captured: {card.lastCaptured}</span>
                              </div>
                            )}
                            {card.features.length > 0 && (
                              <div className="features">
                                {card.features.map((feature, idx) => (
                                  <div key={idx} className="feature-item">
                                    <Checkmark size={16} />
                                    <span>{feature}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                            {card.updated && (
                              <div className="card-footer">
                                <span>Updated: {card.updated}</span>
                                <Link href="#">View details</Link>
                              </div>
                            )}
                          </div>
                        </Tile>
                      </Column>
                    ))}
                  </Grid>
                </div>
              </TabPanel>

              {/* Application Summary Tab */}
              <TabPanel>
                <div className="tab-content">
                  <p>Application summary content coming soon...</p>
                </div>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Column>
      </Grid>

      <ComplianceSetupWizard
        open={tearsheetOpen}
        onClose={() => setTearsheetOpen(false)}
      />
    </div>
  );
};

export default ComplianceMonitoring;

// Made with Bob