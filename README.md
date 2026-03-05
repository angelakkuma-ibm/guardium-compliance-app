# Guardium Compliance Application

A React application built with Carbon Design System showcasing Guardium's compliance management features, including Day 0/Day 2 onboarding experience, Smart Assistant wizard, Policy management, and Framework Explorer.

## Features

### 🚀 Day 0/Day 2 Experience
- **Day 0 (Immediate Value)**: Compliance readiness reports and shadow IT discovery
- **Day 2 (Continuous Value)**: Cloud definitions and continuous discovery
- Built with Carbon for IBM Products Tearsheet component
- Trial status banner with upgrade options

### 🧙 Smart Assistant
- Step-by-step wizard for new users
- Framework selection and policy configuration
- Built with Carbon Wizard component

### 📋 Policy Management
- Grouped policy list view for existing users
- Search and filter capabilities
- Policy details and actions

### 🔍 Framework Explorer
- Browse compliance frameworks (PCI DSS, HIPAA, SOC 2, GDPR)
- View framework requirements and controls
- Built with Carbon Tabs and DataTable components

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## Installation

1. Navigate to the project directory:
```bash
cd guardium-compliance-app
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode

Start the development server:
```bash
npm start
```

The application will open in your browser at [http://localhost:3000](http://localhost:3000)

### Production Build

Create an optimized production build:
```bash
npm run build
```

The build files will be in the `build/` directory.

## Project Structure

```
guardium-compliance-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AppHeader.jsx          # Global navigation header
│   │   ├── Day0Day2Tearsheet.jsx  # Day 0/Day 2 onboarding experience
│   │   └── Day0Day2Tearsheet.scss
│   ├── pages/
│   │   ├── Dashboard.jsx          # Main dashboard with quick start
│   │   ├── Dashboard.scss
│   │   ├── LandingPage.jsx        # User type selection
│   │   ├── LandingPage.scss
│   │   ├── SmartAssistant.jsx     # New user wizard
│   │   ├── SmartAssistant.scss
│   │   ├── PolicyList.jsx         # Existing user policy view
│   │   ├── PolicyList.scss
│   │   ├── FrameworkExplorer.jsx  # Framework browser
│   │   └── FrameworkExplorer.scss
│   ├── App.jsx                    # Main app with routing
│   ├── App.scss
│   ├── index.jsx                  # App entry point
│   └── index.scss                 # Global styles
├── package.json
└── README.md
```

## Key Dependencies

- **React** (18.2.0): UI library
- **@carbon/react** (1.45.0): Carbon Design System components
- **@carbon/ibm-products** (2.43.0): Carbon for IBM Products components
- **react-router-dom** (6.20.0): Client-side routing
- **sass** (1.69.5): SCSS preprocessing

## Navigation

### Main Routes

- `/` - Dashboard (home page with Day 0/Day 2 quick start)
- `/landing` - User type selection (New vs Existing user)
- `/smart-assistant` - Smart Assistant wizard for new users
- `/policy-list` - Policy management for existing users
- `/framework-explorer` - Browse compliance frameworks

### User Flows

**New User Flow:**
1. Dashboard → Click "Launch Quick Start"
2. Day 0/Day 2 Tearsheet opens
3. View compliance reports and shadow IT discovery
4. Toggle continuous cloud discovery (Day 2)

**Alternative New User Flow:**
1. Landing Page → Select "New User"
2. Smart Assistant wizard
3. Select framework → Configure policies → Review

**Existing User Flow:**
1. Landing Page → Select "Existing User"
2. Policy List with grouped policies
3. Search, filter, and manage policies

## Carbon Design System

This application uses IBM's Carbon Design System for consistent, accessible UI components:

- **Carbon React**: Core components (Button, Grid, Column, TextInput, etc.)
- **Carbon for IBM Products**: Enterprise components (Tearsheet, Wizard, PageHeader)
- **Carbon Icons**: Icon library
- **Carbon Themes**: White theme (g10)

### Design Tokens

The application uses Carbon design tokens for:
- **Colors**: `$layer`, `$text-primary`, `$border-subtle`, etc.
- **Spacing**: `$spacing-03` through `$spacing-09` (8px increments)
- **Typography**: `heading-01` through `heading-07`, `body-long-01`, etc.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Tips

### Hot Reload
The development server supports hot module replacement. Changes to React components will update automatically without full page reload.

### SCSS Compilation
SCSS files are automatically compiled when imported in JavaScript/JSX files. Use Carbon design tokens for consistent theming.

### Component Development
- Use Carbon components from `@carbon/react` and `@carbon/ibm-products`
- Follow Carbon design guidelines for spacing, typography, and colors
- Ensure accessibility with proper ARIA labels and keyboard navigation

## Troubleshooting

### Port Already in Use
If port 3000 is already in use, you can specify a different port:
```bash
PORT=3001 npm start
```

### Module Not Found
If you encounter module errors, try:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Styling Issues
Ensure Carbon styles are imported in the correct order in `src/index.scss`:
1. Carbon React base styles
2. Carbon for IBM Products styles (without-carbon version)
3. Custom application styles

## License

This project is for demonstration purposes.

## Support

For questions or issues, please contact the development team.