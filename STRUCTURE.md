# New Code Structure - Easy to Maintain! 🎯

## Tech Stack
- **Next.js 16** - React framework (routing, SSR, building)
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling (iOS/Apple clean look)
- **Supabase** - Backend authentication (login/signup)
- **Framer Motion** - Smooth animations (Genshin/Valorant style)

---

## 📁 New File Organization

### Before (OLD - Hard to Maintain)
```
app/home/page.tsx     ← 250+ lines, EVERYTHING in one file
```

### After (NEW - Easy to Maintain)
```
components/
├── ui/
│   ├── Navbar.tsx              ← Navbar with logout
│   └── FloatingParticles.tsx   ← Background animation particles
└── sections/
    ├── HeroSection.tsx         ← Main title section
    ├── MessageSection.tsx      ← Message + image/icon section
    ├── GridCardsSection.tsx    ← 6-card grid section
    └── FinalSection.tsx        ← Closing message section

app/home/page.tsx               ← 60 lines, just orchestration
```

---

## ✏️ How to Customize Each Section

### 1. Navbar (`components/ui/Navbar.tsx`)
**Line 7-8**: Change the title
```tsx
<Navbar title="Your Website Name" onLogout={handleLogout} />
```

### 2. Hero Section (`components/sections/HeroSection.tsx`)
**What it does**: Big title with floating particles and scroll-down arrow

**To customize** - Edit in `app/home/page.tsx` line 43:
```tsx
<HeroSection 
  title="Your Main Title" 
  subtitle="Your subtitle here" 
/>
```

### 3. Message Section (`components/sections/MessageSection.tsx`)
**What it does**: Title + paragraph + image/icon on the right

**To customize** - Edit in `app/home/page.tsx` lines 45-49:
```tsx
<MessageSection
  title="Section Title"
  message="Your message here. Can be multiple sentences."
  iconEmoji="💝"  // or "🎁" or "🌟"
/>
```

**To add a real image instead of emoji**:
1. Put image in `public/` folder (e.g., `public/photo.jpg`)
2. Edit `components/sections/MessageSection.tsx` line 32-36:
```tsx
<img 
  src="/photo.jpg" 
  alt="Description"
  className="w-full h-full object-cover rounded-2xl"
/>
```

### 4. Grid Cards Section (`components/sections/GridCardsSection.tsx`)
**What it does**: 6 cards in a grid with hover animations

**To customize** - Edit in `app/home/page.tsx` lines 30-37:
```tsx
const gridCards = [
  { emoji: '❤️', title: 'Our First Date', desc: 'That amazing dinner' },
  { emoji: '🎬', title: 'Movie Nights', desc: 'All the laughs' },
  { emoji: '🌴', title: 'Beach Trip', desc: 'Best vacation ever' },
  // ... add more
]
```

Then use it (line 51):
```tsx
<GridCardsSection title="Our Memories" cards={gridCards} />
```

### 5. Final Section (`components/sections/FinalSection.tsx`)
**What it does**: Big closing title + message + rotating emoji + animated emojis

**To customize** - Edit in `app/home/page.tsx` lines 53-58:
```tsx
<FinalSection
  title="Your Final Title"
  message="Closing message here."
  mainEmoji="⭐"  // The big rotating one
  animatedEmojis={['✨', '💫', '🌟']}  // Bottom row
/>
```

---

## 🎨 Changing Colors

All colors use Tailwind CSS. Search and replace throughout `components/`:

**Current gradient**: `from-pink-500 via-purple-500 to-blue-500`

**To change**:
- Pink → Red: Find `pink-` → Replace `red-`
- Purple → Indigo: Find `purple-` → Replace `indigo-`
- Blue → Teal: Find `blue-` → Replace `teal-`

**Available colors**: `red`, `orange`, `yellow`, `green`, `teal`, `blue`, `indigo`, `purple`, `pink`

---

## 🚀 Running the Website

```bash
cd C:\Users\Lenovo\Documents\Code\birthday-gift
npm run dev
```

Open http://localhost:3000

---

## 📝 Quick Customization Checklist

1. **Edit text content** in `app/home/page.tsx` (lines 30-58)
2. **Add your photos** to `public/` folder
3. **Change colors** in component files (search & replace)
4. **Set up Supabase** (see SETUP.md)
5. **Test it** - Run dev server and check each section

---

## 💡 Benefits of New Structure

✅ **Each section is a separate file** - easy to find and edit
✅ **Reusable components** - use MessageSection multiple times if needed
✅ **Clear props** - see exactly what you can customize
✅ **No more 250+ line files** - each file is focused and small
✅ **TypeScript types** - autocomplete helps you know what to change

---

## Example: Adding Another Message Section

In `app/home/page.tsx`, just add:
```tsx
<MessageSection
  title="Another Section"
  message="More content here!"
  iconEmoji="🎉"
/>
```

That's it! The component handles all animations automatically.
