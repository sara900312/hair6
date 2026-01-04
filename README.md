# نظام إدارة العيادة - Clinic Management System

A modern, offline-first clinic management application built with React, Vite, and TypeScript. Manage customers, services, sessions, and track revenue - all with complete offline support.

<div align="center">

[![Built with React](https://img.shields.io/badge/React-18-blue.svg?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-purple.svg?logo=vite)](https://vitejs.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-blue.svg?logo=tailwindcss)](https://tailwindcss.com)
[![PWA Ready](https://img.shields.io/badge/PWA-Ready-brightgreen.svg)](https://web.dev/progressive-web-apps/)
[![Electron Ready](https://img.shields.io/badge/Electron-31-black.svg?logo=electron)](https://www.electronjs.org)

</div>

## ✨ Features

### Core Functionality
- 👥 **Customer Management**: Add, edit, delete, and track customers
- 🏥 **Service Management**: Track services (hair transplants, plasma sessions)
- 📊 **Real-time Statistics**: Dashboard with key metrics and insights
- 💾 **Offline Support**: Complete offline functionality with IndexedDB
- 📱 **PWA Ready**: Install as standalone app on any device
- 🌐 **No Backend Required**: All data stored locally in your browser

### Data Management
- 📥 **Import/Export**: Backup and restore data as JSON files
- 🔒 **Data Privacy**: All data stays on your device, no cloud storage
- 🎯 **Fast Search**: Quickly find customers and services
- 📈 **Revenue Tracking**: Monitor total revenue and sessions

### User Experience
- 🎨 **Modern Design**: Clean, intuitive interface with Tailwind CSS
- 🌙 **Dark Mode Ready**: Theme support built-in
- 📱 **Responsive**: Works seamlessly on desktop, tablet, and mobile
- 🌍 **Arabic Support**: Full RTL support for Arabic language
- ⚡ **Fast Performance**: Optimized builds with code splitting

### Desktop (Future Ready)
- 💻 **Electron Compatible**: Can be packaged as native Windows/Mac/Linux app
- 🔐 **Security First**: Context isolation and sandboxing ready

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ ([Install with nvm](https://github.com/nvm-sh/nvm))
- npm 10+ (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone <YOUR_REPO_URL>
cd clinic-management

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:8080`

## 📚 Available Commands

```bash
# Development
npm run dev          # Start dev server with hot reload

# Building
npm run build        # Build for production (creates dist/)
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Run ESLint to check code quality
npm run type-check   # Check TypeScript types

# Electron (Future)
npm run build:electron  # Build web + Electron main process
```

## 📖 Project Structure

```
clinic-management/
├── src/
│   ├── components/       # React components (UI & features)
│   ├── pages/           # Page components (routes)
│   ├── lib/             # Utilities (database, PWA)
│   ├── hooks/           # Custom React hooks
│   ├── App.tsx          # Root component with routing
│   ├── main.tsx         # Entry point with PWA setup
│   └── index.css        # Global styles
├── electron/            # Electron main process (future)
├── public/              # Static assets & PWA files
├── dist/                # Production build (generated)
└── package.json         # Dependencies & scripts
```

See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) for detailed architecture documentation.

## 🎯 Usage

### Dashboard
- View key statistics (customers, services, revenue)
- See offline status indicator
- Quick access to management pages

### Managing Customers
1. Navigate to "Customers"
2. Click "Add Customer" button
3. Enter customer name and phone
4. Click "Save"
5. Edit or delete customers as needed

### Managing Services
1. Go to "Services" page
2. Click "Add Service"
3. Select customer and service type
4. Enter sessions and price
5. Add notes if needed
6. Save service

### Backup & Restore
- **Export**: Click export button to download JSON backup
- **Import**: Click import button and select JSON backup file
- Backups contain all customer and service data

## 📱 Installation as PWA

### On Desktop/Mobile Browser
1. Open the app in your browser
2. Look for "Install" button (usually in address bar)
3. Click "Install" or "Add to Home Screen"
4. Access from your home screen/dock

The app works perfectly offline once installed!

## 💾 Data Storage

- **Storage**: IndexedDB (browser's native database)
- **Capacity**: Typically 50MB+ (browser dependent)
- **Privacy**: All data stays on your device
- **Persistence**: Data survives browser updates
- **Sync**: Manual via import/export

## 🏗️ Technical Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Runtime | Node.js | 20+ |
| Framework | React | 18.3 |
| Build Tool | Vite | 5.4 |
| Language | TypeScript | 5.8 |
| Styling | Tailwind CSS | 3.4 |
| Components | shadcn/ui | Latest |
| Router | React Router | 6.30 |
| State | React Query | 5.83 |
| Forms | React Hook Form | 7.61 |
| Icons | Lucide React | 0.462 |
| Database | IndexedDB | Native |
| PWA | Service Workers | Native |

## 🔒 Security

- **Context Isolation**: Electron ready with context isolation
- **No Node Integration**: Safe Electron preload scripts
- **Input Validation**: All inputs validated with Zod
- **No External Calls**: No data sent to external servers
- **HTTPS Ready**: Can be deployed with HTTPS/SSL

## 🌐 Browser Support

| Browser | Support |
|---------|---------|
| Chrome/Edge | ✅ Full Support |
| Firefox | ✅ Full Support |
| Safari | ✅ Full Support (iOS 13+) |
| Mobile Browsers | ✅ Full Support |
| IE 11 | ❌ Not Supported |

## 🎨 Customization

### Theme Colors
Edit `src/index.css` CSS variables:
```css
:root {
  --primary: 165 60% 40%;
  --accent: 45 90% 55%;
  --success: 145 60% 45%;
  /* ... more colors ... */
}
```

### Language
- Default: Arabic (RTL)
- Currently: Bilingual Arabic/English
- Easily extensible for more languages

### Styles
- Uses Tailwind CSS utility classes
- Custom CSS in `src/index.css`
- shadcn/ui components for consistency

## 🚀 Deployment

### Web Deployment
Option 1: Netlify (Recommended)
```bash
npm run build  # Creates dist/ folder
# Deploy dist/ folder to Netlify
```

Option 2: Vercel, GitHub Pages, or any static host
```bash
npm run build
# Upload dist/ folder to your hosting service
```

### Desktop Deployment (Future)
```bash
npm run build:electron
# Use electron-builder to package
# Creates Windows .exe, macOS .dmg, Linux AppImage
```

See [ELECTRON_SETUP.md](./ELECTRON_SETUP.md) for detailed Electron guide.

## 📝 Development

### Code Style
- ESLint configuration included
- TypeScript for type safety
- React hooks best practices
- Component composition patterns

### Adding New Features
1. Create components in `src/components/`
2. Create pages in `src/pages/`
3. Add utilities in `src/lib/`
4. Update routes in `src/App.tsx`

### Database Operations
Use functions from `src/lib/database.ts`:
```typescript
import { addCustomer, getCustomers, deleteCustomer } from "@/lib/database";

// Add customer
const id = await addCustomer({ name: "أحمد", phone: "966501234567", createdAt: new Date().toISOString() });

// Get all customers
const customers = await getCustomers();

// Delete customer
await deleteCustomer(id);
```

## 🐛 Troubleshooting

### App won't load
- Clear browser cache: Ctrl+Shift+Delete (Windows) or Cmd+Shift+Delete (Mac)
- Check console: F12 → Console tab
- Verify dev server is running: `npm run dev`

### Data lost
- Check IndexedDB: F12 → Storage → IndexedDB
- Restore from backup: Use import feature with JSON file

### Offline not working
- Service Worker not registered: Check browser console
- Refresh page: Ctrl+F5
- Check manifest.json is served

### Build fails
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear build cache: `rm -rf dist node_modules/.vite`
- Update packages: `npm update`

## 📞 Support

For issues, questions, or suggestions:
1. Check documentation in PROJECT_STRUCTURE.md
2. Review ELECTRON_SETUP.md for desktop features
3. Check browser console (F12) for errors
4. Verify IndexedDB data with DevTools

## 📄 License

This project uses:
- React, Vite, TypeScript, Tailwind CSS (MIT)
- shadcn/ui, Radix UI (MIT)
- Electron (MIT)
- Lucide Icons (ISC)

All code is free to use and modify.

## 🎯 Roadmap

### Current Version
- ✅ Customer management
- ✅ Service tracking
- ✅ Revenue analytics
- ✅ Offline support
- ✅ PWA installation
- ✅ Import/Export

### Planned Features
- 📅 Appointment scheduling
- 📸 Photo gallery per customer
- 🔔 Notifications and reminders
- 📊 Advanced analytics & reports
- 🌤️ Cloud sync (optional)
- 💻 Desktop app (Electron)
- 📞 SMS/Email integration

## 🤝 Contributing

This project is fully open for customization and enhancement. Feel free to:
- Add new features
- Improve existing code
- Fix bugs
- Submit pull requests

## 🙏 Acknowledgments

Built with:
- [React](https://react.dev) - UI library
- [Vite](https://vitejs.dev) - Build tool
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [shadcn/ui](https://ui.shadcn.com) - Components
- [TypeScript](https://www.typescriptlang.org) - Type safety

---

<div align="center">

**Made with ❤️ for clinic management**

Questions? Check [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) or [ELECTRON_SETUP.md](./ELECTRON_SETUP.md)

</div>
