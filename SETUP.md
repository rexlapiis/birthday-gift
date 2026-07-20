# Birthday Gift Website Setup

## Prerequisites
- Node.js installed
- Supabase account (free tier works)

## Setup Instructions

### 1. Install Dependencies
Already done! Dependencies are installed.

### 2. Set up Supabase

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Go to Project Settings > API
4. Copy your project URL and anon/public key
5. Update `.env.local` file with your credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
   ```

### 3. Enable Email Authentication in Supabase

1. In your Supabase project, go to Authentication > Providers
2. Make sure Email provider is enabled
3. Configure email templates if you want (optional)

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- 🔐 Authentication with Supabase (Sign up / Sign in)
- 🎨 Clean iOS/Apple-inspired design
- ✨ Smooth animations like Genshin Impact/Valorant websites
- 📱 Fully responsive
- 🎉 Multiple birthday sections with parallax effects
- 🌈 Beautiful gradient backgrounds
- 💫 Floating particle animations

## Customization

### Change Content
Edit `app/home/page.tsx` to customize:
- Birthday messages
- Memory cards
- Colors and animations
- Add photos (put them in `/public` folder)

### Change Colors
The website uses Tailwind CSS. Main color scheme:
- Pink: `pink-100` to `pink-500`
- Purple: `purple-100` to `purple-500`
- Blue: `blue-100` to `blue-500`

Edit these in any `.tsx` file to change the look.

## Deployment

Deploy to Vercel (free):
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables (NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY)
5. Deploy!

---

Made with 💖 for someone special
