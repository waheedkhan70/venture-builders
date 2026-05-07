# Admin Portal - Next.js Dashboard

A modern, responsive, and efficient Admin Dashboard built with Next.js, Material-UI (MUI), Zustand, and NextAuth.js. This project integrates with the [DummyJSON API](https://dummyjson.com/) for authentication and data management.

## Features

- **Authentication**: Secure admin login using NextAuth.js and DummyJSON Auth API.
- **State Management**: Robust state management with Zustand, featuring async actions and persistent storage.
- **Route Protection**: Middleware-based route protection for the dashboard.
- **User Management**:
  - Responsive list view with MUI Table.
  - Server-side pagination and search.
  - Detailed single user profile view.
- **Product Catalog**:
  - Grid-based product list.
  - Advanced filtering by category.
  - Search functionality.
  - Single product view with image carousel and detailed specs.
- **Performance**: Optimized with `useMemo`, `useCallback`, and efficient caching in Zustand.
- **Premium UI**: Crafted with a custom MUI theme, smooth transitions, and responsive layouts.

## Why Zustand?

Zustand was chosen for this project because:
- **Simplicity**: Minimal boilerplate compared to Redux.
- **Performance**: Optimized rendering out of the box.
- **Async Actions**: Native support for async operations without complex middleware.
- **Scalability**: Perfect for small to medium-sized applications like this dashboard.

## Caching Strategy

We implemented a client-side caching strategy in the Zustand stores:
- **Time-based Caching**: API responses are cached for 5 minutes.
- **Key-based Storage**: Data is cached per query (search term, page, category) to avoid redundant network requests.
- **Consistency**: Ensures a snappy user experience when navigating between list and detail views.

## Installation & Setup

### 1. Clone the repository
```bash
git clone <your-repo-link>
cd admin-portal
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file in the root directory:
```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret_key_here
```

### 4. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see the result.

## Demo Credentials
- **Username**: `emilys`
- **Password**: `emilyspass`

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **UI Library**: Material-UI (MUI)
- **State Management**: Zustand
- **Authentication**: NextAuth.js
- **Icons**: MUI Icons
- **HTTP Client**: Axios
