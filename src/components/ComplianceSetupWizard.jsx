import React, { useState } from 'react';
import { CreateTearsheet, CreateTearsheetStep } from '@carbon/ibm-products';
import {
  RadioButtonGroup,
  RadioButton,
  Dropdown,
  TextInput,
  Button,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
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
  Link,
  FileUploader
} from '@carbon/react';
import { Checkmark, WarningAlt } from '@carbon/icons-react';
import './ComplianceSetupWizard.scss';

const ComplianceSetupWizard = ({ open, onClose }) => {
  const [complianceType, setComplianceType] = useState('out-of-box');
  const [selectedPolicy, setSelectedPolicy] = useState('pii');
  const [notificationType, setNotificationType] = useState('user');
  const [selectedDatabases, setSelectedDatabases] = useState([]);
  const [sensitiveDataOption, setSensitiveDataOption] = useState('manual');

  // Database data
  const databaseHeaders = [
    { key: 'instanceName', header: 'Instance name' },
    { key: 'databaseName', header: 'Database name' },
    { key: 'type', header: 'Type' },
    { key: 'hostName', header: 'Host name' },
    { key: 'ipAddress', header: 'IP address' },
    { key: 'port', header: 'Port' },
    { key: 'readyFor', header: 'Ready for' }
  ];

  const databaseRows = [
    {
      id: '1',
      instanceName: '9.30.24.66:8.4.0',
      databaseName: 'GUARDIUM_QA',
      type: 'MYSQL',
      hostName: 'dbServerRHEL81.fyre.ibm.com',
      ipAddress: '9.30.24.66',
      port: '3380',
      readyFor: 'Needs agent'
    },
    {
      id: '2',
      instanceName: '',
      databaseName: '',
      type: 'MYSQL',
      hostName: 'sys-auto-rh7x64-db02.svl.ibm.com',
      ipAddress: '9.46.227.165',
      port: '3380',
      readyFor: 'Needs agent'
    },
    {
      id: '3',
      instanceName: 'ON9CDBSE',
      databaseName: 'ON9CDBSE@ON9CDBSE',
      type: 'ORACLE',
      hostName: 'DBSERVERRHEL81.FYRE.IBM.COM',
      ipAddress: '9.30.24.66',
      port: '1521',
      readyFor: 'Needs agent'
    },
    {
      id: '4',
      instanceName: 'ON9PUCOR',
      databaseName: 'ON9PUCOR',
      type: 'ORACLE',
      hostName: 'UC-ORACLE-AEST1.FYRE.IBM.COM',
      ipAddress: '10.11.9.243',
      port: '1521',
      readyFor: ''
    },
    {
      id: '5',
      instanceName: 'ON9CORAC',
      databaseName: 'ON9CORAC',
      type: 'ORACLE',
      hostName: 'ORACLE-CDB11.FYRE.IBM.COM',
      ipAddress: '10.11.93.50',
      port: '1521',
      readyFor: ''
    }
  ];

  // Application data
  const applicationHeaders = [
    { key: 'applicationName', header: 'Application name' },
    { key: 'instanceName', header: 'Instance name' },
    { key: 'databaseName', header: 'Database name' },
    { key: 'type', header: 'Type' },
    { key: 'host', header: 'Host' },
    { key: 'unconfigured', header: 'Unconfigured' }
  ];

  const applicationRows = [
    {
      id: '1',
      applicationName: 'Banking Operations (Banking)',
      instanceName: '',
      databaseName: '',
      type: '',
      host: '',
      unconfigured: ''
    },
    {
      id: '2',
      applicationName: 'Customer Service (SAP)',
      instanceName: '',
      databaseName: '',
      type: '',
      host: '',
      unconfigured: 'X'
    }
  ];

  const policyOptions = [
    { id: 'pii', text: 'Personally Identifiable Information (PII)' },
    { id: 'hipaa', text: 'HIPAA' },
    { id: 'pci', text: 'PCI DSS' },
    { id: 'gdpr', text: 'GDPR' }
  ];

  return (
    <CreateTearsheet
      open={open}
      onClose={onClose}
      title="Set up compliance monitoring"
      description="Configure compliance monitoring for your databases"
      className="compliance-setup-wizard"
      submitButtonText="Run setup"
      cancelButtonText="Cancel"
      backButtonText="Back"
      nextButtonText="Next"
    >
      {/* Step 1: Before you begin */}
      <CreateTearsheetStep
        title="Before you begin"
        subtitle="Introduction"
        description="The smart assistant for compliance monitoring automates the following activities through a simple workflow"
      >
        <div className="wizard-step-content">
          <p className="step-intro">
            The smart assistant for compliance monitoring automates the following activities through a simple workflow:
          </p>
          <ul className="activity-list">
            <li>Identify databases to monitor</li>
            <li>Install compliance monitoring policies</li>
            <li>Schedule policy updates</li>
            <li>Populate groups with objects to monitor</li>
            <li>Run activity-monitoring reports</li>
            <li>Scan for database tables containing sensitive data</li>
          </ul>
          <p className="note-text">
            Configuring scans for database tables containing sensitive data requires database credentials with the correct permissions. 
            Gather the credentials and verify permissions before you begin or optionally configure the scans later.{' '}
            <Link href="#">Get scripts</Link>
          </p>
          <p>
            After completing the smart assistant workflow, compliance monitoring policies are distributed to all collectors attached 
            to the central manager and you are ready to begin protecting data.
          </p>
          <p className="important-note">
            <strong>Important:</strong> Monitoring agents (S-TAPs and universal connectors) can be installed after completing the smart 
            assistant workflow. Open <Link href="#">Deploy Monitoring Agents</Link> to get started with S-TAPs. Database traffic is 
            examined after the agents are installed. Open Configure Universal Connector on collectors to get started with universal 
            connectors. The connector shows in Compliance Monitoring only if it has active traffic.
          </p>
        </div>
      </CreateTearsheetStep>

      {/* Step 2: Select compliance type */}
      <CreateTearsheetStep
        title="Select compliance type"
        subtitle="Choose your compliance framework"
      >
        <div className="wizard-step-content">
          <p className="step-question">Which compliance type do you want to configure?</p>
          <RadioButtonGroup
            name="compliance-type"
            valueSelected={complianceType}
            onChange={(value) => setComplianceType(value)}
          >
            <RadioButton labelText="Out of the box policies" value="out-of-box" id="out-of-box" />
            <RadioButton labelText="Custom policies" value="custom" id="custom" />
          </RadioButtonGroup>

          <div className="policy-dropdown">
            <Dropdown
              id="policy-select"
              titleText=""
              label="Select a policy"
              items={policyOptions}
              itemToString={(item) => (item ? item.text : '')}
              selectedItem={policyOptions.find(p => p.id === selectedPolicy)}
              onChange={({ selectedItem }) => setSelectedPolicy(selectedItem.id)}
            />
          </div>

          <div className="alert-section">
            <h4>Add alert notification (optional)</h4>
            <Dropdown
              id="notification-type"
              titleText="Notification Type"
              label="Select notification type"
              items={[{ id: 'mail', text: 'MAIL' }]}
              itemToString={(item) => (item ? item.text : '')}
            />

            <RadioButtonGroup
              name="notification-recipient"
              legendText="Type"
              valueSelected={notificationType}
              onChange={(value) => setNotificationType(value)}
            >
              <RadioButton labelText="User" value="user" id="user" />
              <RadioButton labelText="Email" value="email" id="email" />
            </RadioButtonGroup>

            <div className="alert-receiver">
              <TextInput
                id="alert-receiver"
                labelText="Alert receiver"
                placeholder="admin"
                required
              />
              <Button kind="secondary" size="sm">
                Search Users
              </Button>
            </div>
          </div>
        </div>
      </CreateTearsheetStep>

      {/* Step 3: Select databases to monitor */}
      <CreateTearsheetStep
        title="Select databases to monitor"
        subtitle="Choose databases and applications"
      >
        <div className="wizard-step-content">
          <Tabs>
            <TabList aria-label="Database selection tabs">
              <Tab>Databases</Tab>
              <Tab>Applications</Tab>
            </TabList>
            <TabPanels>
              <TabPanel>
                <DataTable rows={databaseRows} headers={databaseHeaders}>
                  {({
                    rows,
                    headers,
                    getHeaderProps,
                    getRowProps,
                    getTableProps,
                    getTableContainerProps
                  }) => (
                    <TableContainer {...getTableContainerProps()}>
                      <TableToolbar>
                        <TableToolbarContent>
                          <div className="toolbar-actions">
                            <Link href="#">Provide credentials</Link>
                            <Link href="#">Import from...</Link>
                            <Link href="#">Ignore S-TAP status</Link>
                          </div>
                          <Checkbox labelText="Show aliases" id="show-aliases" />
                          <Button kind="secondary" size="sm">
                            Filter
                          </Button>
                        </TableToolbarContent>
                      </TableToolbar>
                      <Table {...getTableProps()}>
                        <TableHead>
                          <TableRow>
                            <TableHeader>
                              <Checkbox id="select-all" labelText="" hideLabel />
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
                                <Checkbox id={`select-${row.id}`} labelText="" hideLabel />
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
              </TabPanel>
              <TabPanel>
                <DataTable rows={applicationRows} headers={applicationHeaders}>
                  {({
                    rows,
                    headers,
                    getHeaderProps,
                    getRowProps,
                    getTableProps,
                    getTableContainerProps
                  }) => (
                    <TableContainer {...getTableContainerProps()}>
                      <TableToolbar>
                        <TableToolbarContent>
                          <Link href="#">Import from CSV</Link>
                          <Button kind="secondary" size="sm">
                            Filter
                          </Button>
                        </TableToolbarContent>
                      </TableToolbar>
                      <Table {...getTableProps()}>
                        <TableHead>
                          <TableRow>
                            <TableHeader>
                              <Checkbox id="select-all-apps" labelText="" hideLabel />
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
                                <Checkbox id={`select-app-${row.id}`} labelText="" hideLabel />
                              </TableCell>
                              {row.cells.map((cell) => (
                                <TableCell key={cell.id}>{cell.value}</TableCell>
                              ))}
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                      <div className="table-footer">
                        <span>Total: {applicationRows.length} Selected: 0</span>
                      </div>
                    </TableContainer>
                  )}
                </DataTable>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </div>
      </CreateTearsheetStep>

      {/* Step 4: Search for sensitive data */}
      <CreateTearsheetStep
        title="Search for sensitive data"
        subtitle="Define sensitive data tables"
      >
        <div className="wizard-step-content">
          <p>
            Compliance monitoring policies contain rules for monitoring access to database tables. Effective compliance monitoring 
            depends on identifying tables that contain sensitive data like credit card numbers or personally-identifiable information.
          </p>
          <p className="step-question">How do you want to identify database tables containing sensitive data?</p>
          <RadioButtonGroup
            name="sensitive-data-option"
            valueSelected={sensitiveDataOption}
            onChange={(value) => setSensitiveDataOption(value)}
          >
            <RadioButton labelText="Manually define table names" value="manual" id="manual" />
            <RadioButton labelText="Skip for now" value="skip" id="skip" />
          </RadioButtonGroup>

          {sensitiveDataOption === 'manual' && (
            <div className="csv-import-section">
              <p>
                Import the names of tables containing sensitive data from one or more CSV files and manually refine the list using 
                the add and remove actions. The list of tables is added to a sensitive-objects group for monitoring.
              </p>
              <div className="file-upload-section">
                <TextInput
                  id="csv-file"
                  labelText="Select CSV file"
                  placeholder="Select CSV file"
                  readOnly
                />
                <Button kind="secondary">Browse</Button>
              </div>
              <TextInput
                id="field-delimiter"
                labelText="Field delimiter"
                placeholder=","
                required
              />
              <Dropdown
                id="column-import"
                titleText="Column to import"
                label="CSV column to import"
                items={[{ id: 'col1', text: 'CSV column to import' }]}
                itemToString={(item) => (item ? item.text : '')}
              />
              <Button kind="secondary" disabled>
                Load
              </Button>

              <div className="table-list-section">
                <div className="table-list-header">
                  <Button kind="ghost" size="sm" hasIconOnly iconDescription="Add" />
                  <Button kind="ghost" size="sm" hasIconOnly iconDescription="Remove" />
                  <Button kind="secondary" size="sm">
                    Filter
                  </Button>
                </div>
                <div className="table-list-content">
                  <div className="empty-state">
                    <p>No items to display</p>
                  </div>
                </div>
                <div className="table-footer">
                  <span>Total: 0 Selected: 0</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </CreateTearsheetStep>

      {/* Step 5: Select databases for vulnerability assessment */}
      <CreateTearsheetStep
        title="Select databases for vulnerability assessment"
        subtitle="Optional vulnerability scanning"
      >
        <div className="wizard-step-content">
          <p>Configure vulnerability assessment for selected databases (optional).</p>
        </div>
      </CreateTearsheetStep>

      {/* Step 6: Summary */}
      <CreateTearsheetStep
        title="Summary"
        subtitle="Review your configuration"
      >
        <div className="wizard-step-content">
          <p>Clicking Run Setup takes the following actions:</p>
          
          <div className="summary-section">
            <div className="summary-item completed">
              <Checkmark size={16} className="status-icon" />
              <div className="summary-details">
                <div className="summary-title">Install compliance monitoring policy</div>
                <div className="summary-value">Smart Assistant PII</div>
                <Link href="#">View details</Link>
              </div>
            </div>

            <div className="summary-item completed">
              <Checkmark size={16} className="status-icon" />
              <div className="summary-details">
                <div className="summary-title">Schedule policy reinstallation</div>
                <div className="summary-value">Run once every day</div>
                <Link href="#">Edit</Link>
              </div>
            </div>

            <div className="summary-item completed">
              <Checkmark size={16} className="status-icon" />
              <div className="summary-details">
                <div className="summary-title">Populate server IP group</div>
                <div className="summary-value">Data Privacy - Sensitive Data DB Server IP - Hierarchical</div>
              </div>
            </div>

            <div className="summary-item completed">
              <Checkmark size={16} className="status-icon" />
              <div className="summary-details">
                <div className="summary-title">Schedule hierarchical group flattening</div>
                <div className="summary-value">Run once every day</div>
                <Link href="#">Edit</Link>
              </div>
            </div>
          </div>

          <div className="required-actions">
            <p><strong>You must complete the following actions:</strong></p>
            <div className="summary-item warning">
              <WarningAlt size={16} className="status-icon" />
              <div className="summary-details">
                <div className="summary-title">Populate groups</div>
                <div className="summary-value">2</div>
                <Link href="#">View details</Link>
              </div>
            </div>
          </div>
        </div>
      </CreateTearsheetStep>
    </CreateTearsheet>
  );
};

export default ComplianceSetupWizard;

// Made with Bob