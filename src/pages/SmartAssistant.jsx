import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Grid,
  Column,
  ProgressIndicator,
  ProgressStep,
  Button,
  Select,
  SelectItem,
  Checkbox,
  Tag,
  Tile
} from '@carbon/react';
import { Checkmark } from '@carbon/icons-react';
import './SmartAssistant.scss';

const STEPS = [
  { label: 'Welcome', description: 'Get started' },
  { label: 'Geography', description: 'Select location' },
  { label: 'Industry', description: 'Choose sector' },
  { label: 'Recommendations', description: 'Review policies' },
  { label: 'Confirmation', description: 'Complete setup' }
];

const GEOGRAPHIES = [
  { value: '', label: 'Select geography' },
  { value: 'north-america', label: 'North America' },
  { value: 'europe', label: 'Europe' },
  { value: 'asia-pacific', label: 'Asia Pacific' },
  { value: 'latin-america', label: 'Latin America' },
  { value: 'middle-east', label: 'Middle East' }
];

const INDUSTRIES = [
  { value: '', label: 'Select industry' },
  { value: 'financial', label: 'Financial Services' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'retail', label: 'Retail' },
  { value: 'technology', label: 'Technology' },
  { value: 'manufacturing', label: 'Manufacturing' },
  { value: 'government', label: 'Government' }
];

const RECOMMENDED_POLICIES = {
  'north-america-financial': [
    { id: 1, name: 'SOX Compliance Policy', frameworks: ['SOX', 'GLBA'], reason: 'Required for financial institutions in North America' },
    { id: 2, name: 'PCI-DSS Data Protection', frameworks: ['PCI-DSS'], reason: 'Essential for payment card data security' },
    { id: 3, name: 'CCPA Privacy Policy', frameworks: ['CCPA'], reason: 'California consumer privacy requirements' }
  ],
  'europe-healthcare': [
    { id: 4, name: 'GDPR Data Protection', frameworks: ['GDPR'], reason: 'Mandatory for EU data processing' },
    { id: 5, name: 'HIPAA Healthcare Privacy', frameworks: ['HIPAA'], reason: 'Healthcare data protection standard' },
    { id: 6, name: 'ISO 27001 Security', frameworks: ['ISO 27001'], reason: 'Information security management' }
  ],
  'default': [
    { id: 7, name: 'General Data Protection', frameworks: ['ISO 27001'], reason: 'Baseline data protection' },
    { id: 8, name: 'Access Control Policy', frameworks: ['NIST'], reason: 'Standard access management' },
    { id: 9, name: 'Audit Logging Policy', frameworks: ['NIST'], reason: 'Compliance audit requirements' }
  ]
};

function SmartAssistant() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [geography, setGeography] = useState('');
  const [industry, setIndustry] = useState('');
  const [selectedPolicies, setSelectedPolicies] = useState([]);

  const getRecommendedPolicies = () => {
    const key = `${geography}-${industry}`;
    return RECOMMENDED_POLICIES[key] || RECOMMENDED_POLICIES.default;
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePolicyToggle = (policyId) => {
    setSelectedPolicies(prev =>
      prev.includes(policyId)
        ? prev.filter(id => id !== policyId)
        : [...prev, policyId]
    );
  };

  const handleComplete = () => {
    navigate('/policies');
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return true;
      case 1: return geography !== '';
      case 2: return industry !== '';
      case 3: return selectedPolicies.length > 0;
      case 4: return true;
      default: return false;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="smart-assistant__welcome">
            <h2>Welcome to Smart Assistant</h2>
            <p>
              Let's set up your compliance policies based on your organization's
              geography and industry. This wizard will recommend the most relevant
              policies and frameworks for your needs.
            </p>
            <div className="smart-assistant__features">
              <div className="smart-assistant__feature">
                <Checkmark size={24} />
                <span>Personalized recommendations</span>
              </div>
              <div className="smart-assistant__feature">
                <Checkmark size={24} />
                <span>19+ compliance frameworks</span>
              </div>
              <div className="smart-assistant__feature">
                <Checkmark size={24} />
                <span>Industry best practices</span>
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="smart-assistant__step">
            <h2>Select Your Geography</h2>
            <p>Choose the primary geographic region where your organization operates.</p>
            <Select
              id="geography-select"
              labelText="Geography"
              value={geography}
              onChange={(e) => setGeography(e.target.value)}
            >
              {GEOGRAPHIES.map(geo => (
                <SelectItem key={geo.value} value={geo.value} text={geo.label} />
              ))}
            </Select>
          </div>
        );

      case 2:
        return (
          <div className="smart-assistant__step">
            <h2>Select Your Industry</h2>
            <p>Choose the industry sector that best describes your organization.</p>
            <Select
              id="industry-select"
              labelText="Industry"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
            >
              {INDUSTRIES.map(ind => (
                <SelectItem key={ind.value} value={ind.value} text={ind.label} />
              ))}
            </Select>
          </div>
        );

      case 3:
        const policies = getRecommendedPolicies();
        return (
          <div className="smart-assistant__step">
            <h2>Recommended Policies</h2>
            <p>Based on your selections, we recommend the following policies:</p>
            <div className="smart-assistant__policies">
              {policies.map(policy => (
                <Tile key={policy.id} className="smart-assistant__policy">
                  <Checkbox
                    id={`policy-${policy.id}`}
                    labelText={policy.name}
                    checked={selectedPolicies.includes(policy.id)}
                    onChange={() => handlePolicyToggle(policy.id)}
                  />
                  <div className="smart-assistant__policy-frameworks">
                    {policy.frameworks.map(framework => (
                      <Tag key={framework} type="blue" size="sm">
                        {framework}
                      </Tag>
                    ))}
                  </div>
                  <p className="smart-assistant__policy-reason">{policy.reason}</p>
                </Tile>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="smart-assistant__confirmation">
            <Checkmark size={64} className="smart-assistant__success-icon" />
            <h2>Setup Complete!</h2>
            <p>
              You've selected {selectedPolicies.length} policies. These will be added
              to your policy library and you can customize them further.
            </p>
            <div className="smart-assistant__summary">
              <div className="smart-assistant__summary-item">
                <strong>Geography:</strong> {GEOGRAPHIES.find(g => g.value === geography)?.label}
              </div>
              <div className="smart-assistant__summary-item">
                <strong>Industry:</strong> {INDUSTRIES.find(i => i.value === industry)?.label}
              </div>
              <div className="smart-assistant__summary-item">
                <strong>Policies:</strong> {selectedPolicies.length} selected
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="smart-assistant">
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <div className="smart-assistant__header">
            <h1>Smart Assistant Setup</h1>
          </div>
        </Column>
      </Grid>

      <Grid>
        <Column sm={4} md={8} lg={16}>
          <ProgressIndicator currentIndex={currentStep} spaceEqually>
            {STEPS.map((step, index) => (
              <ProgressStep
                key={index}
                label={step.label}
                description={step.description}
                complete={index < currentStep}
              />
            ))}
          </ProgressIndicator>
        </Column>
      </Grid>

      <Grid>
        <Column sm={4} md={8} lg={12} lgOffset={2}>
          <div className="smart-assistant__content">
            {renderStepContent()}
          </div>
        </Column>
      </Grid>

      <Grid>
        <Column sm={4} md={8} lg={12} lgOffset={2}>
          <div className="smart-assistant__actions">
            {currentStep > 0 && (
              <Button kind="secondary" onClick={handleBack}>
                Back
              </Button>
            )}
            {currentStep < STEPS.length - 1 ? (
              <Button
                kind="primary"
                onClick={handleNext}
                disabled={!canProceed()}
              >
                Next
              </Button>
            ) : (
              <Button kind="primary" onClick={handleComplete}>
                Go to Policies
              </Button>
            )}
          </div>
        </Column>
      </Grid>
    </div>
  );
}

export default SmartAssistant;

// Made with Bob
