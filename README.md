# BuddyScript Frontend

A modern Next.js 16 frontend for the BuddyScript social platform. This application integrates with **Supabase** for authentication and user session management, and communicates with a custom Spring Boot backend API. The UI is based on provided reference files with minimal changes, focusing on functionality, performance, and scalability.

---

## 🚀 Features

### ✅ Authentication & Authorization

- Supabase-powered authentication (email + password).
- Login, logout, and registration workflows.
- Secure access token retrieval using `access-token.provider.ts`.
- Protected routes: feed and other user-only pages.
- Public vs private data access:
  - Users can see all public posts.
  - Users can see their own private posts.

### ✅ Feed System

- Protected `(feed)/` route.
- Full-featured post creation:
  - Text
  - Image upload (Imgbb)
  - Privacy selection: Public or Private
- Real-time-like UI powered by React Query.
- Modular components and hooks.
- Commenting system:
  - Comments
  - Replies
  - Like/unlike for both comments and replies
- Post reactions with correct state syncing.
- View who reacted on posts or comments.

### ⚙️ Architecture Highlights

- Uses the **Next.js App Router**.
- Code follows a **feature-based modular structure**.
- Server Actions used as controllers.
- API calls separated into services for each feature.
- Fully typed with TypeScript + Zod-based validation for DTOs.
- Proxy middleware for API routing.
- Optimized for large-scale feed interactions.

---

## 🧩 Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<your-supabase-key>
NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
API_BASE_URL=<your-api-base-url>
IMBB_API_KEY=<your-key>
```

---

## 📦 Project Structure

```
app/
 ├─ (pages)/
 │   ├─ (auth)/
 │   │   ├─ login/
 │   │   │   ├─ components/
 │   │   │   └─ page.tsx
 │   │   ├─ logout/
 │   │   │   └─ page.tsx
 │   │   └─ registration/
 │   │       └─ components/
 │   └─ (feed)/
 │       ├─ components/
 │       ├─ hooks/
 │       └─ page.tsx
 │
 ├─ (server)/
 │   ├─ actions/
 │   ├─ lib/
 │   │   ├─ dtos/
 │   │   ├─ services/
 │   │   ├─ types/
 │   │   ├─ access-token.provider.ts
 │   │   ├─ api.instance.ts
 │   │   ├─ api.provider.ts
 │   │   └─ action-response-factory.ts
 │
 ├─ lib/
 │   └─ supabase/
 │       └─ client.ts
 │
 ├─ proxy.ts
 │
public/
styles/
```

---

## 🧪 Development Notes

- Server actions behave like controllers.
- Services encapsulate backend communication.
- DTOs ensure type‑safe communication.
- React Query handles caching and optimistic updates.
- Custom ApiProvider handles:
  - fetch wrapping
  - error normalization
  - token injection

---

## 🛠 Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS 4**
- **React Query**
- **Supabase Auth**
- **Radix UI Components**
- **Zod Validation**
- **Imgbb Image Hosting**

Project dependencies:

```
@hookform/resolvers
@radix-ui/react-checkbox
@radix-ui/react-dialog
@radix-ui/react-hover-card
@radix-ui/react-label
@radix-ui/react-popover
@radix-ui/react-scroll-area
@radix-ui/react-slot
@radix-ui/react-switch
@radix-ui/react-tabs
@supabase/ssr
@supabase/supabase-js
@tanstack/react-query
class-variance-authority
clsx
lucide-react
next
react
react-dom
react-hook-form
sonner
tailwind-merge
timeago-react
zod
```

---

## 📌 Features Implemented

### Authentication

- Registration (first name, last name, email, password)
- Login/logout
- Protected feed route

### Feed

- Create posts (text + image)
- Public/private visibility
- Global feed sorted by newest first
- Post reactions (like/unlike)
- Comment + reply system
- Comment reactions
- Who‑reacted display

---

## 🧭 Future Enhancements (Optional)

- Infinite scrolling
- Real‑time updates
- Editable posts/comments
- User profile customization

---

## 📄 License

Part of the BuddyScript platform.

---

## 👨‍💻 Author

Built by **Ashirbad Sarkar** using Next.js, TypeScript, Supabase, and React Query.
