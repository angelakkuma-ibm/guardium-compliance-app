import React, { useState } from 'react';
import {
  Grid,
  Column,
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
  Button,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Tag,
  Dropdown
} from '@carbon/react';
import { Add, Download, Filter } from '@carbon/icons-react';
import './PolicyList.scss';

const POLICIES = [
  {
    id: '1',
    name: 'SOX Compliance Policy',
    status: 'Installed',
    frameworks: ['SOX', 'GLBA'],
    geography: 'North America',
    industry: 'Financial Services',
    lastUpdated: '2024-01-15'
  },
  {
    id: '2',
    name: 'GDPR Data Protection',
    status: 'Installed',
    frameworks: ['GDPR'],
    geography: 'Europe',
    industry: 'All',
    lastUpdated: '2024-02-20'
  },
  {
    id: '3',
    name: 'HIPAA Healthcare Privacy',
    status: 'Available',
    frameworks: ['HIPAA'],
    geography: 'North America',
    industry: 'Healthcare',
    lastUpdated: '2024-01-10'
  },
  {
    id: '4',
    name: 'PCI-DSS Data Protection',
    status: 'Installed',
    frameworks: ['PCI-DSS'],
    geography: 'Global',
    industry: 'Retail',
    lastUpdated: '2024-03-01'
  },
  {
    id: '5',
    name: 'ISO 27001 Security',
    status: 'Available',
    frameworks: ['ISO 27001'],
    geography: 'Global',
    industry: 'All',
    lastUpdated: '2024-02-15'
  },
  {
    id: '6',
    name: 'CCPA Privacy Policy',
    status: 'Available',
    frameworks: ['CCPA'],
    geography: 'North America',
    industry: 'Technology',
    lastUpdated: '2024-01-25'
  },
  {
    id: '7',
    name: 'NIST Cybersecurity Framework',
    status: 'Installed',
    frameworks: ['NIST'],
    geography: 'North America',
    industry: 'Government',
    lastUpdated: '2024-02-10'
  },
  {
    id: '8',
    name: 'Basel II Banking Regulations',
    status: 'Available',
    frameworks: ['Basel II'],
    geography: 'Global',
    industry: 'Financial Services',
    lastUpdated: '2024-01-30'
  }
];

const HEADERS = [
  { key: 'name', header: 'Policy Name' },
  { key: 'frameworks', header: 'Frameworks' },
  { key: 'geography', header: 'Geography' },
  { key: 'industry', header: 'Industry' },
  { key: 'lastUpdated', header: 'Last Updated' },
  { key: 'status', header: 'Status' }
];

const GROUPING_OPTIONS = [
  { id: 'none', label: 'No Grouping' },
  { id: 'framework', label: 'By Framework' },
  { id: 'geography', label: 'By Geography' },
  { id: 'industry', label: 'By Industry' },
  { id: 'status', label: 'By Status' }
];

function PolicyList() {
  const [searchValue, setSearchValue] = useState('');
  const [selectedTab, setSelectedTab] = useState(0);
  const [grouping, setGrouping] = useState('none');

  const filterPolicies = (policies, status) => {
    return policies.filter(policy => {
      const matchesSearch = policy.name.toLowerCase().includes(searchValue.toLowerCase()) ||
                          policy.frameworks.some(f => f.toLowerCase().includes(searchValue.toLowerCase()));
      const matchesStatus = status === 'all' || policy.status === status;
      return matchesSearch && matchesStatus;
    });
  };

  const getFilteredPolicies = () => {
    const statusFilter = selectedTab === 0 ? 'all' : selectedTab === 1 ? 'Installed' : 'Available';
    return filterPolicies(POLICIES, statusFilter);
  };

  const groupPolicies = (policies) => {
    if (grouping === 'none') {
      return { 'All Policies': policies };
    }

    const grouped = {};
    policies.forEach(policy => {
      let keys = [];
      
      switch (grouping) {
        case 'framework':
          keys = policy.frameworks;
          break;
        case 'geography':
          keys = [policy.geography];
          break;
        case 'industry':
          keys = [policy.industry];
          break;
        case 'status':
          keys = [policy.status];
          break;
        default:
          keys = ['All Policies'];
      }

      keys.forEach(key => {
        if (!grouped[key]) {
          grouped[key] = [];
        }
        grouped[key].push(policy);
      });
    });

    return grouped;
  };

  const renderPolicyRow = (row) => (
    <TableRow key={row.id}>
      <TableCell>{row.name}</TableCell>
      <TableCell>
        <div className="policy-list__frameworks">
          {row.frameworks.map(framework => (
            <Tag key={framework} type="blue" size="sm">
              {framework}
            </Tag>
          ))}
        </div>
      </TableCell>
      <TableCell>{row.geography}</TableCell>
      <TableCell>{row.industry}</TableCell>
      <TableCell>{row.lastUpdated}</TableCell>
      <TableCell>
        <Tag type={row.status === 'Installed' ? 'green' : 'gray'}>
          {row.status}
        </Tag>
      </TableCell>
    </TableRow>
  );

  const filteredPolicies = getFilteredPolicies();
  const groupedPolicies = groupPolicies(filteredPolicies);

  return (
    <div className="policy-list">
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <div className="policy-list__header">
            <div>
              <h1>Policy Management</h1>
              <p>Manage and organize your compliance policies</p>
            </div>
            <Button renderIcon={Add} onClick={() => {}}>
              Add Policy
            </Button>
          </div>
        </Column>
      </Grid>

      <Grid>
        <Column sm={4} md={8} lg={16}>
          <Tabs selectedIndex={selectedTab} onChange={({ selectedIndex }) => setSelectedTab(selectedIndex)}>
            <TabList aria-label="Policy tabs">
              <Tab>All Policies ({POLICIES.length})</Tab>
              <Tab>Installed ({POLICIES.filter(p => p.status === 'Installed').length})</Tab>
              <Tab>Available ({POLICIES.filter(p => p.status === 'Available').length})</Tab>
            </TabList>
            <TabPanels>
              <TabPanel>
                <div className="policy-list__content">
                  <div className="policy-list__toolbar">
                    <TableToolbarSearch
                      placeholder="Search policies..."
                      onChange={(e) => setSearchValue(e.target.value)}
                    />
                    <Dropdown
                      id="grouping-dropdown"
                      titleText=""
                      label="Group by"
                      items={GROUPING_OPTIONS}
                      itemToString={(item) => item?.label || ''}
                      selectedItem={GROUPING_OPTIONS.find(opt => opt.id === grouping)}
                      onChange={({ selectedItem }) => setGrouping(selectedItem.id)}
                    />
                    <Button kind="ghost" renderIcon={Filter}>
                      Filter
                    </Button>
                    <Button kind="ghost" renderIcon={Download}>
                      Export
                    </Button>
                  </div>

                  {Object.entries(groupedPolicies).map(([groupName, policies]) => (
                    <div key={groupName} className="policy-list__group">
                      {grouping !== 'none' && (
                        <h3 className="policy-list__group-title">
                          {groupName} ({policies.length})
                        </h3>
                      )}
                      <DataTable rows={policies} headers={HEADERS}>
                        {({ rows, headers, getTableProps, getHeaderProps, getRowProps }) => (
                          <TableContainer>
                            <Table {...getTableProps()}>
                              <TableHead>
                                <TableRow>
                                  {headers.map(header => (
                                    <TableHeader {...getHeaderProps({ header })} key={header.key}>
                                      {header.header}
                                    </TableHeader>
                                  ))}
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {rows.map(row => renderPolicyRow(row))}
                              </TableBody>
                            </Table>
                          </TableContainer>
                        )}
                      </DataTable>
                    </div>
                  ))}
                </div>
              </TabPanel>
              <TabPanel>
                <div className="policy-list__content">
                  <div className="policy-list__toolbar">
                    <TableToolbarSearch
                      placeholder="Search policies..."
                      onChange={(e) => setSearchValue(e.target.value)}
                    />
                    <Dropdown
                      id="grouping-dropdown-installed"
                      titleText=""
                      label="Group by"
                      items={GROUPING_OPTIONS}
                      itemToString={(item) => item?.label || ''}
                      selectedItem={GROUPING_OPTIONS.find(opt => opt.id === grouping)}
                      onChange={({ selectedItem }) => setGrouping(selectedItem.id)}
                    />
                  </div>

                  {Object.entries(groupedPolicies).map(([groupName, policies]) => (
                    <div key={groupName} className="policy-list__group">
                      {grouping !== 'none' && (
                        <h3 className="policy-list__group-title">
                          {groupName} ({policies.length})
                        </h3>
                      )}
                      <DataTable rows={policies} headers={HEADERS}>
                        {({ rows, headers, getTableProps, getHeaderProps }) => (
                          <TableContainer>
                            <Table {...getTableProps()}>
                              <TableHead>
                                <TableRow>
                                  {headers.map(header => (
                                    <TableHeader {...getHeaderProps({ header })} key={header.key}>
                                      {header.header}
                                    </TableHeader>
                                  ))}
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {rows.map(row => renderPolicyRow(row))}
                              </TableBody>
                            </Table>
                          </TableContainer>
                        )}
                      </DataTable>
                    </div>
                  ))}
                </div>
              </TabPanel>
              <TabPanel>
                <div className="policy-list__content">
                  <div className="policy-list__toolbar">
                    <TableToolbarSearch
                      placeholder="Search policies..."
                      onChange={(e) => setSearchValue(e.target.value)}
                    />
                    <Dropdown
                      id="grouping-dropdown-available"
                      titleText=""
                      label="Group by"
                      items={GROUPING_OPTIONS}
                      itemToString={(item) => item?.label || ''}
                      selectedItem={GROUPING_OPTIONS.find(opt => opt.id === grouping)}
                      onChange={({ selectedItem }) => setGrouping(selectedItem.id)}
                    />
                  </div>

                  {Object.entries(groupedPolicies).map(([groupName, policies]) => (
                    <div key={groupName} className="policy-list__group">
                      {grouping !== 'none' && (
                        <h3 className="policy-list__group-title">
                          {groupName} ({policies.length})
                        </h3>
                      )}
                      <DataTable rows={policies} headers={HEADERS}>
                        {({ rows, headers, getTableProps, getHeaderProps }) => (
                          <TableContainer>
                            <Table {...getTableProps()}>
                              <TableHead>
                                <TableRow>
                                  {headers.map(header => (
                                    <TableHeader {...getHeaderProps({ header })} key={header.key}>
                                      {header.header}
                                    </TableHeader>
                                  ))}
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {rows.map(row => renderPolicyRow(row))}
                              </TableBody>
                            </Table>
                          </TableContainer>
                        )}
                      </DataTable>
                    </div>
                  ))}
                </div>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Column>
      </Grid>
    </div>
  );
}

export default PolicyList;

// Made with Bob
