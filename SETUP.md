# Asa Blooms — Setup & Deployment Guide

## 1. Install on your computer

Open Terminal, navigate to this folder, then run:

```bash
npm install
```

## 2. Set up Supabase (free — for auth & user data)

1. Go to https://supabase.com and create a free account
2. Click **New Project**, give it a name (e.g. "asa-blooms")
3. Go to **Project Settings → API**
4. Copy your **Project URL** and **anon public key**

Now create a `.env.local` file in this folder:

```bash
cp .env.local.example .env.local
```

Open `.env.local` and paste your values:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## 3. Run locally

```bash
npm run dev
```

Open http://localhost:3000 — your app is running! 🎉

---

## 4. Push to GitHub

1. Go to https://github.com/new and create a new repository (e.g. `asa-blooms`)
2. In Terminal, run:

```bash
git init
git add .
git commit -m "Initial commit — Asa Blooms"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/asa-blooms.git
git push -u origin main
```

---

## 5. Deploy to Vercel (free)

1. Go to https://vercel.com and sign in with your GitHub account
2. Click **Add New → Project**
3. Import your `asa-blooms` GitHub repository
4. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Click **Deploy**

Your site will be live at `https://asa-blooms.vercel.app` (or a custom domain you set up)!

Every time you push to GitHub, Vercel auto-deploys. ✅

---

## Editing Content

### Add a blog post
Create a new file in `content/blog/my-post-title.md`:

```markdown
---
title: "My Post Title"
date: "2026-07-01"
excerpt: "A short summary shown on the blog list page."
category: "Wellness"
tags: ["mindfulness", "habits"]
---

# My Post Title

Write your content here using Markdown.

## A Section

Paragraphs, **bold**, *italic*, lists — all supported.
```

### Add a library resource
Same format, but save in `content/library/` instead.

### Edit Today's Bloom
Open `src/app/dashboard/page.tsx` and update the `todayBloom` object at the top.

### Edit habits in Tracker
Open `src/app/dashboard/tracker/page.tsx` and update the `defaultHabits` array.

---

## Folder Structure

```
content/
  blog/          ← Blog posts (Markdown files)
  library/       ← Library resources (Markdown files)

src/
  app/
    page.tsx          ← Home page
    about/page.tsx    ← About page
    start/page.tsx    ← Start Here page
    newsletter/page.tsx
    blog/             ← Blog list + individual posts
    library/          ← Library list + individual resources
    login/page.tsx
    register/page.tsx
    dashboard/        ← Authenticated area
      page.tsx        ← Today's Bloom
      journal/        ← Journal
      tracker/        ← Habit + mood tracker
      coach/          ← Bloom Coach chat
  components/
    Navbar.tsx
    Footer.tsx
  lib/
    supabase.ts   ← Supabase client
    content.ts    ← Reads Markdown files
```
