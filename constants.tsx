
import React from 'react';
import { Solution, PricingPlan, Integration, Stat, BlogPost } from './types';

export const SOLUTIONS: Solution[] = [
  {
    id: 'wms',
    title: 'WMS: Warehouse Orchestration',
    description: 'Active Module. World-class warehouse intelligence for hyper-scale logistics.',
    icon: 'fa-warehouse',
    longDescription: 'CodeApto WMS is our flagship production-ready module. Designed for complex, high-velocity environments, it offers autonomous picking routes, real-time inventory synchronization across multi-node facilities, and native integration with warehouse robotics. This isn\'t just management; it\'s orchestration.',
    heroImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop',
    detailedFeatures: [
      'Autonomous Picking & Put-away',
      'Multi-node Facility Control',
      'Real-time IoT Sensor Integration',
      'AI-Powered Slotting Optimization'
    ],
    topFeatures: [
      { feature: 'Robotic Interface', description: 'Plug-and-play drivers for 50+ autonomous mobile robot (AMR) brands.' },
      { feature: 'Digital Twin Warehouse', description: 'Real-time 3D visualization of stock movements and bottlenecks.' },
      { feature: 'Labor Orchestration', description: 'Predictive staffing based on historical order waves and throughput.' }
    ],
    enterpriseBenefits: [
      { title: 'Throughput', value: '45% Faster Fulfilment' },
      { title: 'Accuracy', value: '99.99% Inventory Precision' },
      { title: 'OpEx', value: '30% Lower Labor Costs' }
    ]
  },
  {
    id: 'mdm',
    title: 'MDM: Master Data Hub',
    description: 'Active Module. The single source of truth for global enterprise data.',
    icon: 'fa-database',
    longDescription: 'Our Master Data Management hub is the bedrock of your enterprise. It cleanses, synchronizes, and governs data across your entire tech stack. Whether it\'s product SKUs, supplier metadata, or customer identities, CodeApto MDM ensures zero-latency data integrity across every global node.',
    heroImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc48?q=80&w=2070&auto=format&fit=crop',
    detailedFeatures: [
      'Universal Data Governance',
      'Real-time ERP Synchronization',
      'AI Data Cleansing & Deduplication',
      'Secure Multi-tenant Access'
    ],
    topFeatures: [
      { feature: 'Golden Record Engine', description: 'Automatically resolves conflicting data entries to create a unified master record.' },
      { feature: 'Semantic Search', description: 'Query your entire enterprise data lake using natural language.' },
      { feature: 'Policy Enforcement', description: 'Automated compliance with GDPR, CCPA, and regional data laws.' }
    ],
    enterpriseBenefits: [
      { title: 'Integrity', value: 'Zero Data Discrepancy' },
      { title: 'Speed', value: 'Instant Data Propagation' },
      { title: 'Compliance', value: '100% Automated Governance' }
    ]
  },
  {
    id: 'financial-excellence',
    title: 'Finance Hub (Roadmap)',
    description: 'Coming Soon. Predictive treasury and autonomous global accounting.',
    icon: 'fa-scale-balanced',
    longDescription: 'Currently in the Genesis Development phase. Our Finance Hub will bring autonomous accounting to the modern multinational. Featuring real-time global consolidation and predictive liquidity, it is designed to replace legacy ledgers with a living financial nervous system.',
    heroImage: 'https://images.unsplash.com/photo-1454165833767-027ffae70310?q=80&w=2070&auto=format&fit=crop',
    detailedFeatures: [
      'Multi-entity Global Consolidation',
      'Predictive Cash-Flow AI',
      'Automated Regional Tax Engines',
      'Integrated Treasury Management'
    ],
    topFeatures: [
      { feature: 'Real-time P&L', description: 'Dynamic financial reporting that updates with every single transaction.' },
      { feature: 'Anomaly Radar', description: 'Neural networks that detect fraudulent patterns in real-time.' },
      { feature: 'Smart Contracts', description: 'Blockchain-backed B2B settlement for zero-trust commerce.' }
    ],
    enterpriseBenefits: [
      { title: 'Vision', value: 'Early Access Available' },
      { title: 'Scale', value: 'Global Infrastructure' },
      { title: 'Impact', value: 'Future Proof' }
    ]
  },
  {
    id: 'hcm',
    title: 'HCM & Talent (Roadmap)',
    description: 'Coming Soon. The future of AI-driven workforce planning.',
    icon: 'fa-people-group',
    longDescription: 'In active development. Our HCM module will revolutionize talent intelligence. From automated global payroll to AI-mapped skills matrices, we are building the toolset to empower the 21st-century workforce.',
    heroImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop',
    detailedFeatures: [
      'Universal Payroll Engine',
      'Skills Intelligence Mapping',
      'Performance Prediction',
      'Dynamic Resource Allocation'
    ],
    topFeatures: [
      { feature: 'Skills Ontology', description: 'AI-driven mapping of your entire organization\'s intellectual capital.' },
      { feature: 'Flight Risk AI', description: 'Predictive analytics to identify and retain top-tier talent.' },
      { feature: 'Culture Analytics', description: 'Real-time sentiment tracking across distributed global teams.' }
    ],
    enterpriseBenefits: [
      { title: 'Vision', value: 'Enrolling Design Partners' },
      { title: 'Efficiency', value: 'Automated HR Ops' },
      { title: 'growth', value: 'Talent Acceleration' }
    ]
  }
];

export const INDUSTRIES = [
  { name: 'Manufacturing', icon: 'fa-industry' },
  { name: '3PL & Logistics', icon: 'fa-truck-fast' },
  { name: 'Pharma', icon: 'fa-flask-vial' },
  { name: 'High-Tech', icon: 'fa-microchip' },
  { name: 'Retail Giants', icon: 'fa-basket-shopping' }
];

export const STATS: Stat[] = [
  { value: 'Genesis', label: 'Launch Phase', icon: 'fa-rocket' },
  { value: '2 Modules', label: 'Production Ready', icon: 'fa-check-double' },
  { value: 'Cloud-Native', label: 'Architecture', icon: 'fa-cloud' },
  { value: 'Enterprise', label: 'Target Grade', icon: 'fa-shield-halved' }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Genesis Partnership',
    description: 'For early adopters looking to deploy WMS and MDM.',
    orderLimit: 'WMS + MDM Access',
    features: [
      'Full WMS Orchestration',
      'Master Data Hub Control',
      'Direct Dev-Team Support',
      'Influence Roadmap Design'
    ],
    cta: 'Start Genesis Trial'
  },
  {
    name: 'Sovereign Enterprise',
    description: 'Custom implementation with priority roadmap access.',
    orderLimit: 'Full Suite Early Access',
    features: [
      'Custom Module Extensions',
      'Private Cloud Mesh',
      'Beta Access to Finance & HCM',
      '24/7 Strategic Consulting'
    ],
    cta: 'Connect with Executive Team',
    isPopular: true
  }
];

export const INTEGRATIONS: Integration[] = [
  { name: 'SAP S/4HANA', logo: '/integrations/sap.svg', category: 'Enterprise ERP' },
  { name: 'Oracle NetSuite', logo: '/integrations/oraclenetsuite.png', category: 'Enterprise ERP' },
  { name: 'Salesforce', logo: '/integrations/salesforce.svg', category: 'CRM Solutions' },
  { name: 'Workday', logo: '/integrations/workday.png', category: 'Human Capital' },
  { name: 'Microsoft Dynamics 365', logo: '/integrations/Screenshot 2026-02-10 092124.png', category: 'Enterprise ERP' },
  { name: 'ServiceNow', logo: '/integrations/servicenow.png', category: 'ITSM Platform' },
  { name: 'Shopify Plus', logo: '/integrations/shopify.svg', category: 'D2C Commerce' },
  { name: 'Magento', logo: '/integrations/magento.svg', category: 'D2C Commerce' },
  { name: 'BigCommerce', logo: '/integrations/bigcommerce.svg', category: 'D2C Commerce' },
  { name: 'Blue Yonder', logo: '/integrations/blueyonder.png', category: 'SCM Operations' },
  { name: 'Manhattan Assoc.', logo: '/integrations/manhattan.png', category: 'WMS Legacy' },
  { name: 'Infor', logo: '/integrations/infor.png', category: 'Enterprise ERP' }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'ai-driven-logistics',
    title: 'The Neural Warehouse: AI-Driven Logistics',
    excerpt: 'How autonomous agents are redefining specific efficiency in the modern warehouse, reducing picking errors by 99% and optimizing slotting in real-time.',
    content: `
      <p>The modern warehouse is no longer just a storage facility; it is a dynamic, living organism. At CodeApto, we are pioneering the concept of the "Neural Warehouse" — an ecosystem where every inventory movement is choreographed by predictive AI.</p>
      
      <h3>From Static to Dynamic</h3>
      <p>Traditional WMS relies on static rules. "Put Item A in Aisle 1." But what if Aisle 1 is congested? What if Item A is trending and should be near the dock? Our AI agents analyze real-time throughput to dynamically re-slot inventory, slashing travel time by up to 35%.</p>

      <h3>The Role of Autonomous Agents</h3>
      <p>Our architecture deploys lightweight software agents for every SKU. These agents "negotiate" for space and priority, effectively turning your warehouse into a self-optimizing market of resources.</p>
      
      <p>This isn't just automation; it's autonomy.</p>
    `,
    author: 'Dr. Arin V.',
    date: 'Oct 12, 2025',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1555529733-0e670560f7e1?q=80&w=2070&auto=format&fit=crop',
    category: 'Technology'
  },
  {
    id: 'sovereign-cloud-infrastructure',
    title: 'Why Data Sovereignty Matters for Indian Enterprise',
    excerpt: 'Navigating the complex landscape of data residency laws and why a sovereign cloud architecture is critical for long-term compliance and security.',
    content: `
      <p>In an era of global digital trade, data boundaries are becoming as important as physical borders. For Indian enterprises, the Digital Personal Data Protection Act (DPDP) is a wake-up call.</p>

      <h3>Hyper-Local Compliance</h3>
      <p>Reliance on generic global cloud providers often leaves critical gaps in data residency compliance. CodeApto's Sovereign Cloud Mesh is architected from the ground up to ensure that sensitive financial and operational data never leaves the sovereign jurisdiction without explicit, encrypted consent.</p>

      <h3>Zero-Trust Architecture</h3>
      <p>We assume breach. That's why every node in our network operates on a Zero-Trust basis. Identity is verified continuously, not just at the gate. This ensures that even in a multi-cloud environment, your core IP remains virtually untouchable.</p>
    `,
    author: 'Sarah Jenkins',
    date: 'Nov 05, 2025',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop',
    category: 'Compliance'
  },
  {
    id: 'future-of-commerce',
    title: 'Orchestration vs. Management: The Future of Commerce',
    excerpt: 'Stop managing silos. Start orchestrating value. A deep dive into the philosophy behind CodeApto’s unified enterprise mesh.',
    content: `
      <p>Management implies control over static resources. Orchestration implies the harmonious coordination of moving parts. In high-velocity commerce, you don't need a manager; you need a conductor.</p>

      <h3>Breaking the Silos</h3>
      <p>ERP, CRM, WMS—historically, these have been separate fiefdoms. CodeApto dissolves these boundaries. Our Master Data Hub acts as the central nervous system, ensuring that a sale on Shopify instantly triggers a pick-list in the warehouse and a journal entry in the ledger.</p>

      <h3>The Speed of Now</h3>
      <p>Orchestration means zero latency. It means your business moves at the speed of thought. By unifying these layers, we unlock a level of agility that legacy ERPs simply cannot match.</p>
    `,
    author: 'Vikram Singh',
    date: 'Dec 01, 2025',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop',
    category: 'Strategy'
  }
];
