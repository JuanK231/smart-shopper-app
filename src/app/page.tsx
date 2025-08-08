'use client';

import ShoppingListApp from '@/components/shopping-list-app';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start p-4 sm:p-8">
      <ShoppingListApp />
    </main>
  );
}
