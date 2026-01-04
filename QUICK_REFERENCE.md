# Quick Reference Guide

Fast lookup for common commands and patterns.

## 🚀 Getting Started

```bash
# First time setup
git clone <repo-url>
cd clinic-management
npm install

# Start development
npm run dev
# Opens at http://localhost:8080
```

## 📋 Common Commands

### Development
```bash
npm run dev              # Start dev server with hot reload
npm run build            # Build for production (web)
npm run preview          # Preview production build locally
```

### Code Quality
```bash
npm run lint             # Check code style with ESLint
npm run type-check       # Verify TypeScript types
```

### Desktop (Future)
```bash
npm run build:electron   # Build web + Electron app
npm run build:electron-main  # Build only Electron
```

## 📁 File Locations

| What | Where |
|------|-------|
| React Components | `src/components/` |
| Pages/Routes | `src/pages/` |
| Database Logic | `src/lib/database.ts` |
| PWA Features | `src/lib/pwa.ts` |
| Global Styles | `src/index.css` |
| Main Layout | `src/App.tsx` |
| Entry Point | `src/main.tsx` |
| Electron Main | `electron/main.ts` |
| Config | `vite.config.ts` |

## 🗂️ Project Structure at a Glance

```
clinic-management/
├── src/                          # React app source
│   ├── components/               # UI components
│   ├── pages/                    # Page components
│   ├── lib/                      # Business logic
│   │   ├── database.ts          # IndexedDB operations
│   │   └── pwa.ts               # PWA utilities
│   ├── App.tsx                   # Root with routing
│   └── main.tsx                  # Entry point
├── electron/                     # Electron setup
│   ├── main.ts                   # Main process
│   └── preload.ts                # IPC bridge
├── public/                       # Static assets
│   ├── manifest.json             # PWA config
│   ├── service-worker.js         # Offline support
│   └── icon-*.png                # App icons
├── dist/                         # Production build (generated)
└── package.json                  # Dependencies
```

## 🔧 Common Tasks

### Add a New Component

1. Create `src/components/MyComponent.tsx`:
```tsx
interface MyComponentProps {
  title: string;
}

export default function MyComponent({ title }: MyComponentProps) {
  return <div className="p-4">{title}</div>;
}
```

2. Use in another component:
```tsx
import MyComponent from "@/components/MyComponent";

// In JSX:
<MyComponent title="Example" />
```

### Add a New Page

1. Create `src/pages/MyPage.tsx`:
```tsx
export default function MyPage() {
  return <main className="container py-8">My Page</main>;
}
```

2. Add route in `src/App.tsx`:
```tsx
import MyPage from "./pages/MyPage";

// In Routes:
<Route path="/my-page" element={<MyPage />} />
```

### Work with Database

```tsx
import { 
  addCustomer, 
  getCustomers, 
  deleteCustomer 
} from "@/lib/database";

// Add customer
const id = await addCustomer({
  name: "أحمد علي",
  phone: "+966501234567",
  createdAt: new Date().toISOString()
});

// Get all customers
const customers = await getCustomers();

// Delete customer
await deleteCustomer(id);
```

### Use Notifications

```tsx
import { toast } from "sonner";

// Success
toast.success("تم الحفظ بنجاح");

// Error
toast.error("حدث خطأ");

// Info
toast.info("معلومة مهمة");
```

### Create a Form

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
});

export default function MyForm() {
  const form = useForm({
    resolver: zodResolver(formSchema),
  });

  async function onSubmit(values) {
    console.log(values);
    // Add database call here
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>الاسم</FormLabel>
              <FormControl>
                <Input placeholder="أدخل الاسم" {...field} />
              </FormControl>
            </FormItem>
          )}
        />
        <Button type="submit">حفظ</Button>
      </form>
    </Form>
  );
}
```

### Work with PWA

```tsx
import {
  registerServiceWorker,
  isOnline,
  canInstall,
  installApp,
  isStandalone,
} from "@/lib/pwa";

// Register service worker (done in main.tsx)
registerServiceWorker();

// Check if online
if (isOnline()) {
  console.log("Connected!");
}

// Check if app is installable
if (canInstall()) {
  const success = await installApp();
}

// Check if running as PWA
if (isStandalone()) {
  console.log("Running as PWA");
}
```

## 🎨 Styling Guide

### Using Tailwind Classes

```tsx
// Padding
<div className="p-4">           {/* All sides */}
<div className="px-4 py-2">     {/* Horizontal & vertical */}

// Responsive
<div className="text-sm md:text-base lg:text-lg">

// Flexbox
<div className="flex items-center justify-between gap-4">

// Grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

// Text
<p className="text-sm text-muted-foreground">

// Colors (defined in index.css)
<div className="bg-primary text-primary-foreground">
<button className="bg-accent hover:opacity-90">
```

### Adding Custom CSS

Edit `src/index.css`:
```css
@layer utilities {
  .custom-class {
    @apply flex items-center justify-center gap-2;
  }
}
```

## 🔐 Environment Variables

Create `.env` file at project root:
```env
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=Clinic Management
```

Use in code:
```tsx
const apiUrl = import.meta.env.VITE_API_URL;
```

## 🧪 Testing Offline

1. Open DevTools (F12)
2. Go to Application tab
3. Left sidebar → Service Workers
4. Check "Offline" checkbox
5. Refresh page
6. App should still work!

## 📊 Performance Tips

- Lazy load routes with `React.lazy()`
- Use React Query for server state
- Memoize expensive computations
- Split large components
- Use code splitting in Vite

## 🔍 Debugging

### In Browser
```
F12 → Console     # View logs
F12 → Storage     # Check IndexedDB
F12 → Network     # View requests
F12 → Application → Service Workers  # Check SW
```

### TypeScript
```bash
npm run type-check  # Find type errors
```

### Linting
```bash
npm run lint        # Check code issues
```

## 📱 Responsive Breakpoints

Tailwind CSS breakpoints:
```
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

Example:
```tsx
<div className="
  grid-cols-1        {/* Mobile */}
  md:grid-cols-2     {/* Tablet */}
  lg:grid-cols-4     {/* Desktop */}
">
```

## 🌍 Internationalization

Text appears in both Arabic and English. Add new strings in components:
```tsx
<h1>{isArabic ? "مرحباً" : "Welcome"}</h1>
```

Or use i18n library for production.

## 🚀 Deployment Checklist

Before deploying:
- [ ] `npm run type-check` passes
- [ ] `npm run lint` passes with no errors
- [ ] `npm run build` succeeds
- [ ] Test offline mode works
- [ ] Update favicon in `/public`
- [ ] Update manifest in `public/manifest.json`
- [ ] Update app icons
- [ ] Set proper theme colors

Then deploy:
```bash
npm run build
# Upload dist/ folder to hosting
```

## 💡 Useful Tips

- **Hot reload**: Changes reflect instantly in dev
- **Strict mode**: TypeScript catches errors early
- **Component names**: Use PascalCase
- **Filenames**: Use kebab-case or PascalCase matching component
- **Comments**: Use TypeScript JSDoc for better IDE help
- **Git**: Commit before major changes

## 📚 Documentation Files

- **README.md** - Project overview & setup
- **PROJECT_STRUCTURE.md** - Detailed architecture
- **ELECTRON_SETUP.md** - Desktop app guide
- **MIGRATION_SUMMARY.md** - What changed
- **QUICK_REFERENCE.md** - This file

## 🔗 Useful Links

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [TypeScript](https://www.typescriptlang.org)
- [MDN Web Docs](https://developer.mozilla.org)

## 🆘 Common Issues

| Issue | Solution |
|-------|----------|
| Blank screen | Clear cache (Ctrl+Shift+Delete) |
| Styles not loading | Check index.css import in main.tsx |
| Database empty | Check IndexedDB in DevTools |
| Types error | Run `npm run type-check` |
| Lint errors | Run `npm run lint -- --fix` |

---

**Last Updated**: 2024
**Version**: 1.0
**Status**: Production Ready ✅
