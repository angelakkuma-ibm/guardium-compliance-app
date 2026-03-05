import React, { useState, useMemo } from 'react';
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
  TableSelectAll,
  TableSelectRow,
  Button,
  Search,
  Pagination,
  FilterableMultiSelect,
  Tag
} from '@carbon/react';
import { Add, Checkmark, Close } from '@carbon/icons-react';
import './FrameworkExplorer.scss';

const FrameworkExplorer = () => {
  const [selectedFrameworks, setSelectedFrameworks] = useState([]);
  const [selectedGeographies, setSelectedGeographies] = useState([]);
  const [selectedIndustries, setSelectedIndustries] = useState([]);
  const [selectedInstalled, setSelectedInstalled] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(100);

  // Filter options
  const frameworkOptions = [
    { id: 'gdpr', text: 'GDPR' },
    { id: 'hipaa', text: 'HIPAA' },
    { id: 'pci-dss', text: 'PCI DSS' },
    { id: 'soc2', text: 'SOC 2' },
    { id: 'iso27001', text: 'ISO 27001' },
    { id: 'nist', text: 'NIST' },
    { id: 'ccpa', text: 'CCPA' },
    { id: 'basel', text: 'Basel II' }
  ];

  const geographyOptions = [
    { id: 'north-america', text: 'North America' },
    { id: 'europe', text: 'Europe' },
    { id: 'asia-pacific', text: 'Asia Pacific' },
    { id: 'global', text: 'Global' }
  ];

  const industryOptions = [
    { id: 'healthcare', text: 'Healthcare' },
    { id: 'finance', text: 'Financial Services' },
    { id: 'retail', text: 'Retail' },
    { id: 'technology', text: 'Technology' },
    { id: 'government', text: 'Government' }
  ];

  const installedOptions = [
    { id: 'installed', text: 'Installed' },
    { id: 'not-installed', text: 'Not Installed' }
  ];

  // Sample policy data with framework, geography, and industry associations
  const allPolicies = [
    { id: '1', name: '--BC Auditing', type: 'Data security policy', rules: 2, lastChanged: '2025-10-09 16:17:53', installed: false, selectiveAudit: false, frameworks: ['basel'], geographies: ['global'], industries: ['finance'] },
    { id: '2', name: 'ActivityInsightsPolicy [template]', type: 'Data security policy', rules: 1, lastChanged: '2025-12-18 10:25:00', installed: false, selectiveAudit: false, frameworks: [], geographies: ['north-america'], industries: [] },
    { id: '3', name: 'Advanced Data Security Policy', type: 'Data security policy', rules: 10, lastChanged: '2026-02-04 13:24:04', installed: true, selectiveAudit: false, frameworks: ['iso27001', 'nist'], geographies: ['global'], industries: [] },
    { id: '4', name: 'Advanced Data Security Policy [template]', type: 'Data security policy', rules: 10, lastChanged: '2025-12-18 10:25:00', installed: false, selectiveAudit: false, frameworks: ['iso27001'], geographies: ['global'], industries: [] },
    { id: '5', name: 'Allow-All [template]', type: 'Data security policy', rules: 0, lastChanged: '2025-12-18 10:25:00', installed: false, selectiveAudit: false, frameworks: [], geographies: [], industries: [] },
    { id: '6', name: 'Basel II [template]', type: 'Data security policy', rules: 11, lastChanged: '2025-12-18 10:25:00', installed: false, selectiveAudit: true, frameworks: ['basel'], geographies: ['global'], industries: ['finance'] },
    { id: '7', name: 'Basic Data Security Policy', type: 'Data security policy', rules: 17, lastChanged: '2026-02-06 12:22:38', installed: true, selectiveAudit: false, frameworks: [], geographies: [], industries: [] },
    { id: '8', name: 'Basic Data Security Policy [template]', type: 'Data security policy', rules: 11, lastChanged: '2025-12-18 10:25:00', installed: false, selectiveAudit: false, frameworks: [], geographies: [], industries: [] },
    { id: '9', name: 'CCPA for Db2 for z/OS [template]', type: 'Data security policy', rules: 7, lastChanged: '2025-12-18 10:25:07', installed: false, selectiveAudit: true, frameworks: ['ccpa'], geographies: ['north-america'], industries: ['technology'] },
    { id: '10', name: 'CCPA [template]', type: 'Data security policy', rules: 10, lastChanged: '2025-12-18 10:25:00', installed: false, selectiveAudit: true, frameworks: ['ccpa'], geographies: ['north-america'], industries: [] },
    { id: '11', name: 'CHN Basics', type: 'Data security policy', rules: 6, lastChanged: '2025-09-23 01:45:47', installed: false, selectiveAudit: false, frameworks: [], geographies: ['asia-pacific'], industries: [] },
    { id: '12', name: 'CHN Octal Chars', type: 'Data security policy', rules: 8, lastChanged: '2025-09-23 01:46:19', installed: false, selectiveAudit: false, frameworks: [], geographies: ['asia-pacific'], industries: [] },
    { id: '13', name: 'CHN Posix classes', type: 'Data security policy', rules: 5, lastChanged: '2025-09-23 01:46:03', installed: false, selectiveAudit: false, frameworks: [], geographies: ['asia-pacific'], industries: [] },
    { id: '14', name: 'CHNLFD', type: 'Data security policy', rules: 1, lastChanged: '2025-09-23 01:37:35', installed: false, selectiveAudit: false, frameworks: [], geographies: ['asia-pacific'], industries: [] },
    { id: '15', name: 'Compliance - MON 01', type: 'Data security policy', rules: 1, lastChanged: '2025-09-30 22:08:20', installed: false, selectiveAudit: false, frameworks: [], geographies: [], industries: [] },
    { id: '16', name: 'Compliance - MON 02', type: 'Data security policy', rules: 1, lastChanged: '2025-10-14 12:47:03', installed: false, selectiveAudit: true, frameworks: [], geographies: [], industries: [] },
    { id: '17', name: 'Compliance - MON 03', type: 'Data security policy', rules: 2, lastChanged: '2025-10-08 15:13:11', installed: false, selectiveAudit: true, frameworks: [], geographies: [], industries: [] },
    { id: '18', name: 'Copy [2026-02-24-00:16:03] of PCI [template]', type: 'Data security policy', rules: 18, lastChanged: '2026-02-24 00:27:11', installed: false, selectiveAudit: true, frameworks: ['pci-dss'], geographies: ['global'], industries: ['retail', 'finance'] },
    { id: '19', name: 'Data Privacy - PII [template]', type: 'Data security policy', rules: 10, lastChanged: '2025-10-10 10:25:07', installed: false, selectiveAudit: false, frameworks: ['gdpr'], geographies: ['europe'], industries: [] },
    { id: '20', name: 'GDPR [template]', type: 'Data security policy', rules: 12, lastChanged: '2025-12-18 10:25:00', installed: false, selectiveAudit: true, frameworks: ['gdpr'], geographies: ['europe'], industries: [] }
  ];

  // Filter policies based on selected filters
  const filteredPolicies = useMemo(() => {
    return allPolicies.filter(policy => {
      // Search filter
      if (searchValue && !policy.name.toLowerCase().includes(searchValue.toLowerCase())) {
        return false;
      }
      
      // Framework filter
      if (selectedFrameworks.length > 0) {
        const hasMatchingFramework = selectedFrameworks.some(fw =>
          policy.frameworks.includes(fw.id)
        );
        if (!hasMatchingFramework) return false;
      }
      
      // Geography filter
      if (selectedGeographies.length > 0) {
        const hasMatchingGeography = selectedGeographies.some(geo =>
          policy.geographies.includes(geo.id)
        );
        if (!hasMatchingGeography) return false;
      }
      
      // Industry filter
      if (selectedIndustries.length > 0) {
        const hasMatchingIndustry = selectedIndustries.some(ind =>
          policy.industries.includes(ind.id)
        );
        if (!hasMatchingIndustry) return false;
      }
      
      // Installed filter
      if (selectedInstalled.length > 0) {
        const hasMatchingInstalled = selectedInstalled.some(inst => {
          if (inst.id === 'installed') return policy.installed === true;
          if (inst.id === 'not-installed') return policy.installed === false;
          return false;
        });
        if (!hasMatchingInstalled) return false;
      }
      
      return true;
    });
  }, [searchValue, selectedFrameworks, selectedGeographies, selectedIndustries, selectedInstalled]);

  const headers = [
    { key: 'name', header: 'Name' },
    { key: 'type', header: 'Type' },
    { key: 'frameworks', header: 'Frameworks' },
    { key: 'rules', header: 'Rules' },
    { key: 'lastChanged', header: 'Last changed' },
    { key: 'installed', header: 'Installed' },
    { key: 'selectiveAudit', header: 'Selective audit trail' }
  ];

  // Helper function to get display text for framework IDs
  const getFrameworkText = (id) => frameworkOptions.find(f => f.id === id)?.text || id.toUpperCase();

  const rows = filteredPolicies.map(policy => ({
    id: policy.id,
    name: policy.name,
    type: policy.type,
    frameworks: (
      <div className="tag-container">
        {policy.frameworks.length > 0 ? (
          policy.frameworks.map(fw => (
            <Tag key={fw} type="blue" size="sm">
              {getFrameworkText(fw)}
            </Tag>
          ))
        ) : (
          <span className="no-tags">—</span>
        )}
      </div>
    ),
    rules: policy.rules,
    lastChanged: policy.lastChanged,
    installed: policy.installed ? (
      <Checkmark size={16} className="installed-checkmark" />
    ) : (
      <Close size={16} className="not-installed-icon" />
    ),
    selectiveAudit: policy.selectiveAudit ? 'true' : 'false'
  }));

  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedRows = rows.slice(startIndex, endIndex);

  return (
    <div className="framework-explorer">
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <div className="framework-explorer__header">
            <h1>Security Policies</h1>
          </div>
        </Column>
      </Grid>

      <Grid className="framework-explorer__filters">
        <Column sm={4} md={2} lg={3}>
          <FilterableMultiSelect
            id="framework-filter"
            titleText="Frameworks"
            items={frameworkOptions}
            itemToString={(item) => (item ? item.text : '')}
            selectedItems={selectedFrameworks}
            onChange={({ selectedItems }) => setSelectedFrameworks(selectedItems)}
            placeholder="Select frameworks"
          />
        </Column>
        <Column sm={4} md={2} lg={3}>
          <FilterableMultiSelect
            id="geography-filter"
            titleText="Geographies"
            items={geographyOptions}
            itemToString={(item) => (item ? item.text : '')}
            selectedItems={selectedGeographies}
            onChange={({ selectedItems }) => setSelectedGeographies(selectedItems)}
            placeholder="Select geographies"
          />
        </Column>
        <Column sm={4} md={2} lg={3}>
          <FilterableMultiSelect
            id="industry-filter"
            titleText="Industries"
            items={industryOptions}
            itemToString={(item) => (item ? item.text : '')}
            selectedItems={selectedIndustries}
            onChange={({ selectedItems }) => setSelectedIndustries(selectedItems)}
            placeholder="Select industries"
          />
        </Column>
        <Column sm={4} md={2} lg={3}>
          <FilterableMultiSelect
            id="installed-filter"
            titleText="Installed Status"
            items={installedOptions}
            itemToString={(item) => (item ? item.text : '')}
            selectedItems={selectedInstalled}
            onChange={({ selectedItems }) => setSelectedInstalled(selectedItems)}
            placeholder="Select status"
          />
        </Column>
      </Grid>

      <Grid>
        <Column sm={4} md={8} lg={16}>
          <div className="framework-explorer__toolbar">
            <Search
              size="lg"
              placeholder="Search"
              labelText="Search"
              closeButtonLabelText="Clear search input"
              id="search-1"
              onChange={(e) => setSearchValue(e.target.value)}
              value={searchValue}
            />
            <div className="framework-explorer__toolbar-actions">
              <Button kind="primary" size="sm" renderIcon={Add}>
                Add/install policies
              </Button>
            </div>
          </div>
        </Column>
      </Grid>

      <Grid>
        <Column sm={4} md={8} lg={16}>
          <DataTable rows={paginatedRows} headers={headers}>
            {({
              rows,
              headers,
              getHeaderProps,
              getRowProps,
              getSelectionProps,
              getTableProps,
              getTableContainerProps,
              selectAll,
              selectRow
            }) => (
              <TableContainer {...getTableContainerProps()}>
                <Table {...getTableProps()}>
                  <TableHead>
                    <TableRow>
                      <TableSelectAll {...getSelectionProps()} />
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
                        <TableSelectRow {...getSelectionProps({ row })} />
                        {row.cells.map((cell) => (
                          <TableCell key={cell.id}>{cell.value}</TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </DataTable>
          
          <div className="framework-explorer__pagination">
            <Pagination
              backwardText="Previous page"
              forwardText="Next page"
              itemsPerPageText="Items per page:"
              page={page}
              pageSize={pageSize}
              pageSizes={[10, 20, 50, 100]}
              totalItems={filteredPolicies.length}
              onChange={({ page, pageSize }) => {
                setPage(page);
                setPageSize(pageSize);
              }}
            />
          </div>
        </Column>
      </Grid>
    </div>
  );
};

export default FrameworkExplorer;

// Made with Bob
