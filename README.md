# CMG Pro BigCommerce Analytics Dashboard

A robust, visually polished web application for analyzing and visualizing BigCommerce customer purchase behavior with actionable AI insights.

![Dashboard Preview](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Next.js](https://img.shields.io/badge/Next.js-14.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.3-38bdf8)

## 🚀 Features

### 📊 **Comprehensive Analytics Dashboards**
- **Overview Dashboard**: Real-time KPIs, revenue metrics, order tracking
- **Conversion Funnels**: Visualize customer journey from visitor to purchase
- **Customer Segmentation**: AI-powered RFM analysis and clustering
- **Cart Abandonment**: Track and recover abandoned carts
- **Product Performance**: Trending products, sales analytics, inventory insights
- **Payment Trends**: Payment method analytics and transaction monitoring
- **Fulfillment Analytics**: Shipping bottleneck detection and optimization
- **Cross-Channel Performance**: Multi-channel sales comparison

### 🤖 **AI-Powered Insights**
- **Customer Segmentation**: Automatic RFM-based customer clustering
- **Churn Prediction**: Identify at-risk customers with actionable recommendations
- **Anomaly Detection**: Statistical anomaly detection for revenue, orders, and traffic
- **Trend Forecasting**: Product trend prediction using time series analysis
- **Actionable Recommendations**: AI-generated business insights and optimization suggestions

### 🎨 **Modern, Polished UI**
- **Sophisticated Loading States**:
  - Animated skeleton loaders with shimmer effects
  - Branded spinners and progress indicators
  - Smooth fade/slide transitions
  - Hardware-accelerated animations
- **Responsive Design**: Mobile-first, works on all devices
- **Dark Mode Support**: Built-in dark mode (extensible)
- **Brand Colors**: Customized color palette for cmgpro.com
- **Accessibility**: ARIA-compliant, reduced motion support

### 🔒 **Enterprise Security**
- **Secure Authentication**: NextAuth.js with credential-based login
- **Environment Variables**: Secure credential management via `.env`
- **Session Management**: JWT-based sessions with 30-day expiry
- **Protected Routes**: Automatic redirect for unauthenticated users

### ⚡ **Performance Optimized**
- **Server Components**: Next.js 14 App Router for optimal performance
- **Code Splitting**: Automatic route-based code splitting
- **Optimized Builds**: Production-ready builds with tree shaking
- **Caching Strategies**: Built-in fetch caching for API calls

## 📋 Prerequisites

- **Node.js**: >= 18.17.0
- **Yarn**: 1.22.19 (enforced via package manager)
- **BigCommerce Store**: Active store with API access
- **RapidAPI Account**: Subscription to StoreInsight API (optional for AI features)

## 🛠️ Setup Instructions

### 1. Clone the Repository

\`\`\`bash
git clone <your-repo-url>
cd next-enterprise
\`\`\`

### 2. Install Dependencies

\`\`\`bash
yarn install
\`\`\`

### 3. Configure Environment Variables

Create a \`.env\` file in the root directory:

\`\`\`bash
cp .env.example .env
\`\`\`

Edit \`.env\` and add your credentials:

\`\`\`env
# BigCommerce API Configuration
BIGCOMMERCE_STORE_HASH=your_store_hash
BIGCOMMERCE_ACCESS_TOKEN=your_access_token
BIGCOMMERCE_CLIENT_ID=your_client_id
BIGCOMMERCE_CLIENT_SECRET=your_client_secret

# RapidAPI Configuration (Optional - for AI features)
RAPIDAPI_KEY=your_rapidapi_key
RAPIDAPI_HOST=storeinsight.p.rapidapi.com

# NextAuth Configuration
NEXTAUTH_SECRET=your_secret_at_least_32_characters_long
NEXTAUTH_URL=http://localhost:3000

# Application Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development

# Admin Credentials (Demo)
ADMIN_USERNAME=admin@cmgpro.com
ADMIN_PASSWORD=demo123
\`\`\`

#### 🔑 Getting BigCommerce API Credentials

1. Log in to your BigCommerce store admin panel
2. Navigate to **Settings > API > API Accounts**
3. Click **Create API Account**
4. Select **V2/V3 API Token**
5. Set the following OAuth Scopes to **read-only**:
   - Orders
   - Customers
   - Products
   - Carts
   - Checkouts
   - Channels
   - Store Information
   - Marketing
   - Content
6. Copy your credentials (store hash, access token, client ID, client secret)

#### 🔐 Generating NextAuth Secret

\`\`\`bash
openssl rand -base64 32
\`\`\`

### 4. Run Development Server

\`\`\`bash
yarn dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Login

Use the demo credentials:
- **Email**: admin@cmgpro.com
- **Password**: demo123

## 🏗️ Project Structure

\`\`\`
├── app/                          # Next.js 14 App Router
│   ├── (dashboard)/              # Dashboard routes (with layout)
│   │   ├── dashboard/            # Dashboard pages
│   │   └── layout.tsx            # Dashboard layout with sidebar
│   ├── api/                      # API routes
│   │   └── auth/                 # NextAuth endpoints
│   ├── login/                    # Login page
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page (redirects)
├── components/                   # React components
│   ├── dashboard/                # Dashboard-specific components
│   ├── charts/                   # Chart components
│   ├── loaders/                  # Loading components
│   ├── providers/                # Context providers
│   └── ui/                       # Reusable UI components
├── lib/                          # Utility libraries
│   ├── ai/                       # AI/ML modules
│   │   ├── anomaly-detection.ts  # Anomaly detection algorithms
│   │   ├── churn-prediction.ts   # Churn prediction model
│   │   └── customer-segmentation.ts # RFM analysis & clustering
│   ├── auth/                     # Authentication config
│   ├── bigcommerce/              # BigCommerce API client
│   ├── rapidapi/                 # StoreInsight integration
│   └── utils/                    # Helper functions
├── types/                        # TypeScript type definitions
│   ├── bigcommerce.ts            # BigCommerce types
│   └── index.ts                  # Common types
├── styles/                       # Global styles
│   └── globals.css               # Tailwind CSS + custom styles
├── env.mjs                       # Environment variable validation
└── package.json                  # Dependencies and scripts
\`\`\`

## 🎨 Available Scripts

- \`yarn dev\`: Start development server
- \`yarn build\`: Build for production
- \`yarn start\`: Start production server
- \`yarn lint\`: Run ESLint
- \`yarn lint:fix\`: Fix ESLint errors
- \`yarn prettier:fix\`: Format code with Prettier

## 📊 API Integrations

### BigCommerce REST API

The dashboard integrates with the following BigCommerce endpoints:

- **V3 Customers API**: Customer data and segmentation
- **V2/V3 Orders API**: Order history and analytics
- **V3 Products API**: Product catalog and performance
- **V3 Carts API**: Shopping cart and abandonment tracking
- **V3 Checkouts API**: Checkout flow analysis
- **V3 Channels API**: Multi-channel performance
- **V3 Payments API**: Payment method analytics
- **V2 Shipping API**: Fulfillment tracking
- **V3 Transactions API**: Transaction history

### StoreInsight (RapidAPI)

Optional AI-powered analytics:

- Customer segmentation and clustering
- Churn risk prediction
- Product trend forecasting
- Anomaly detection
- Conversion optimization insights

## 🧠 AI/ML Features

### Customer Segmentation (RFM Analysis)

Automatically segments customers into:
- **Champions**: High value, frequent buyers
- **Loyal**: Regular, reliable customers
- **Potential**: New customers with growth potential
- **At Risk**: Declining engagement
- **Lost**: Inactive customers

### Churn Prediction

Calculates churn risk score (0-100) based on:
- Days since last order
- Order frequency trends
- Purchase value patterns
- Historical behavior

### Anomaly Detection

Three detection methods:
- **Z-Score**: Standard deviation-based detection
- **IQR**: Interquartile range method (robust to outliers)
- **Moving Average**: Trend-based anomaly detection

## 🎨 Customization

### Brand Colors

Edit \`styles/globals.css\` to customize the color palette:

\`\`\`css
:root {
  --brand-primary: 220 90% 56%;
  --brand-primary-dark: 220 90% 46%;
  --brand-secondary: 160 84% 39%;
  --brand-accent: 45 93% 58%;
}
\`\`\`

### Navigation

Edit \`app/(dashboard)/layout.tsx\` to customize sidebar navigation:

\`\`\`typescript
const navigation = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  // Add more routes...
]
\`\`\`

## 🔒 Security Best Practices

- ✅ All API credentials stored in environment variables
- ✅ Session tokens use JWT with secure secrets
- ✅ Protected routes with automatic authentication checks
- ✅ Input validation using Zod schemas
- ✅ Read-only BigCommerce API access
- ✅ HTTPS required for production

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project to Vercel
3. Add environment variables
4. Deploy

### Self-Hosted

\`\`\`bash
yarn build
yarn start
\`\`\`

Server runs on port 3000 by default.

## 📝 Development Notes

### Adding New Dashboard Pages

1. Create page in \`app/(dashboard)/dashboard/your-page/page.tsx\`
2. Add route to navigation in \`app/(dashboard)/layout.tsx\`
3. Component will automatically use dashboard layout

### API Client Usage

\`\`\`typescript
import { bigCommerceClient } from "@/lib/bigcommerce/client"

// Fetch orders
const orders = await bigCommerceClient.orders.getAll()

// Fetch customers
const customers = await bigCommerceClient.customers.getAll()
\`\`\`

### AI Module Usage

\`\`\`typescript
import { segmentCustomers, calculateCustomerMetrics } from "@/lib/ai/customer-segmentation"

const metrics = calculateCustomerMetrics(customers, orders)
const segments = segmentCustomers(metrics)
\`\`\`

## 🐛 Troubleshooting

### Build Errors

- Ensure all environment variables are set
- Run \`yarn install\` to update dependencies
- Check Node.js version (>= 18.17.0)

### Authentication Issues

- Verify \`NEXTAUTH_SECRET\` is at least 32 characters
- Check \`NEXTAUTH_URL\` matches your deployment URL
- Clear browser cookies and try again

### API Connection Issues

- Verify BigCommerce credentials are correct
- Ensure API scopes include read access
- Check store hash format (no https:// or trailing slashes)

## 📚 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript 5.3
- **Styling**: Tailwind CSS 3.3
- **UI Components**: Radix UI + Custom Components
- **Authentication**: NextAuth.js 4
- **State Management**: Zustand 4
- **Data Fetching**: TanStack Query 5
- **Charts**: Recharts 2
- **Date Handling**: date-fns 3
- **Statistics**: simple-statistics 7
- **Animations**: Framer Motion 10

## 🤝 Contributing

This is a production dashboard for cmgpro.com. For feature requests or bug reports, please contact the development team.

## 📄 License

Proprietary - All rights reserved by CMG Pro

## 📧 Support

For support, email: admin@cmgpro.com

---

**Built with ❤️ for CMG Pro by Claude**
