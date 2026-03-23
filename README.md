# Instantgram 
**Instantgram** is a high-performance social media application inspired by Instagram, focusing on **scalable system architecture** and decoupled data logic.

[![Tech Stack](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue)](https://www.typescriptlang.org/)
[![Sanity](https://img.shields.io/badge/Backend-Sanity-red)](https://www.sanity.io/)

---

## 💡 Why I Built This
Most social media clones focus only on the UI. I built **Instantgram** to tackle the complex engineering challenges behind social platforms:
- **Scalability**: Decoupling the UI from data fetching logic using a Service Layer.
- **Data Integrity**: Managing complex user relationships (Follow/Like/Bookmark) in a NoSQL environment.
- **Performance**: Fetching deeply nested social data without multiple round-trips to the server.

## 🛠 Strategic Engineering Choices

### 1. Decoupled Service Layer Pattern
Instead of bloating Next.js API routes with business logic, I implemented a dedicated **Service Layer**.
- **Result**: Complete separation of concerns. The UI remains focused on rendering, while the Service Layer handles the heavy lifting of GROQ queries.
- **Impact**: This structure allows the backend to be modified or tested without impacting UI components.

### 2. High-Performance Relational Querying (GROQ)
Managing social relations in a Headless CMS (Sanity) requires efficient querying.
- **Optimization**: Engineered complex **GROQ queries** to fetch "Followers," "Like status," and "User Metadata" in a single atomic request.
- **Outcome**: Eliminated the "N+1 query problem" and reduced initial page load time significantly.

### 3. Bulletproof Access Control (Middleware)
Security is baked into the routing logic through Next.js Middleware.
- **Implementation**: Developed custom **Middleware** that intercepts requests at the edge to protect private routes.
- **UX Impact**: Ensures zero "flicker" of private content for unauthenticated users by handling redirects before the page renders.

## 🔥 Critical Problem Solving

### Case Study: Managing Data Relationality in NoSQL
**Context**: In a NoSQL environment like Sanity, determining states like *"Does User A follow User B who also liked Post C?"* often leads to performance bottlenecks.

**Analysis**: Traditional client-side filtering was too slow, and multiple API calls were causing UI lag and data inconsistency.

**Resolution**: 
- Re-architected the data fetching flow to use **Deep Joins** within GROQ.
- Standardized the response using **Strict TypeScript Interfaces** to ensure a predictable data shape.
- **Outcome**: Achieved immediate UI feedback for social actions while maintaining 100% data consistency.

## 🎬 Project Showcase

#### ✅ Auth Flow & Middleware
*Secure login flow and route protection via Next.js Middleware.*
<img src="https://github.com/user-attachments/assets/8ca81045-287c-4e60-a381-9a285d5f8a7d" width="100%" />

---

#### ✅ Social Engagement Loop
*Real-time posts, bookmarking, liking, commenting, and following actions.*
<img src="https://github.com/user-attachments/assets/11f2c497-60a4-4f18-b110-207b576b40da.gif" width="100%" />

---

#### ✅ Search Users & Profile Tabs
*Categorized post views: Uploaded, Liked, and Bookmarked.*
<img src="https://github.com/user-attachments/assets/44f174a2-dc9d-46b0-8317-7150bfa344ee" width="100%" />

---

## 📊 Technical Specs & Growth
- **Architecture**: Service-Oriented Architecture (SOA) within a Next.js environment.
- **Type Safety**: 100% End-to-end type safety from Sanity Schema to React Components.
- **Future Scale**: Planning to implement **Real-time Notifications** using Sanity Listeners (WebSockets).

---
[Live Demo](https://instantgram-nine.vercel.app) | [GitHub Repo](https://github.com/tae0822/Instantgram)
