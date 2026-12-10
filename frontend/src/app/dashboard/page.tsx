'use client';

import { useProtectedRoute } from '@/hooks/useProtectedRoute';

export default function Dashboard() {
  const { user, isLoading } = useProtectedRoute();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>Welcome, {user?.name}</h1>
    </div>
  );
}
