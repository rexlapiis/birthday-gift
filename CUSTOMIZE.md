# Customization Guide

## 🎨 How to Customize Your Website

All birthday-specific content has been removed. Here's where to edit each section:

---

## 📝 File: `app/home/page.tsx`

### 1. Navbar Title (Line 49)
```tsx
[Your Title Here]
```
Change this to whatever you want - could be her name, a special phrase, etc.

### 2. Hero Section (Lines 74-78)
```tsx
Main Title           // Large title - put main message here
Your subtitle goes here   // Smaller text below
```

### 3. Section 2 - Message with Image (Lines 125-145)
```tsx
Section 2 Title      // Change the heading
Write your message here...  // Replace with your message
🖼️                  // Replace this emoji with:
                    // - An actual image: <img src="/your-image.jpg" />
                    // - Or any emoji you like
```

**To add photos:**
1. Put your images in the `public` folder (e.g., `public/photo1.jpg`)
2. Replace the emoji section with:
```tsx
<img 
  src="/photo1.jpg" 
  alt="Description" 
  className="w-full h-full object-cover rounded-2xl"
/>
```

### 4. Section 3 - Grid Cards (Lines 158-183)
Change the 6 cards array (line 163):
```tsx
{ emoji: '1️⃣', title: 'Card 1', desc: 'Description for card 1' },
```
Replace with your own content:
```tsx
{ emoji: '❤️', title: 'Our First Date', desc: 'That amazing dinner' },
{ emoji: '🎬', title: 'Movie Nights', desc: 'All the laughs we shared' },
// ... etc
```

### 5. Section 4 - Final Message (Lines 192-232)
```tsx
Final Section Title      // Change the big heading
Write your closing message here...  // Your final message
⭐  // Main rotating emoji - change to any emoji you want
['✨', '💫', '🌟', '⚡', '🔮', '💎']  // Array of emojis that animate - customize these
```

### 6. Footer (Line 243)
```tsx
Your footer text here
```

---

## 🎨 Changing Colors

The website uses these color schemes. Search and replace to change:

**Current colors:**
- Pink: `pink-50`, `pink-100`, `pink-200`, `pink-300`, `pink-400`, `pink-500`
- Purple: `purple-50`, `purple-100`, `purple-200`, `purple-300`, `purple-400`, `purple-500`
- Blue: `blue-50`, `blue-100`, `blue-400`, `blue-500`

**To change to different colors:**
Replace throughout the file. For example, to use red instead of pink:
- Find: `pink-` → Replace: `red-`

**Available Tailwind colors:**
- `red-`, `orange-`, `yellow-`, `green-`, `teal-`, `blue-`, `indigo-`, `purple-`, `pink-`

---

## 🖼️ Adding Multiple Photos

To add a photo gallery in Section 3, replace the cards with:

```tsx
<div className="grid md:grid-cols-3 gap-8">
  {[
    { img: '/photo1.jpg', caption: 'Caption 1' },
    { img: '/photo2.jpg', caption: 'Caption 2' },
    { img: '/photo3.jpg', caption: 'Caption 3' },
  ].map((item, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05, y: -10 }}
      className="bg-white/80 backdrop-blur-xl rounded-2xl overflow-hidden shadow-xl border border-white/50 cursor-pointer"
    >
      <img 
        src={item.img} 
        alt={item.caption}
        className="w-full h-64 object-cover"
      />
      <p className="p-4 text-center text-gray-700 font-medium">{item.caption}</p>
    </motion.div>
  ))}
</div>
```

---

## 📱 Testing Your Changes

After editing:
```bash
cd C:\Users\Lenovo\Documents\Code\birthday-gift
npm run dev
```

Open http://localhost:3000 to see your changes live!

---

## 💡 Quick Tips

1. **Keep it simple** - Start by just changing the text, then add photos later
2. **Save photos** - Put all images in the `public` folder first
3. **Test often** - After each major change, refresh the browser to see it
4. **Emoji picker** - Windows: `Win + .` to open emoji picker

---

## 🚀 When You're Ready to Deploy

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add your Supabase environment variables
5. Deploy!

Your girlfriend will access it via the deployed URL (e.g., `yoursite.vercel.app`)
