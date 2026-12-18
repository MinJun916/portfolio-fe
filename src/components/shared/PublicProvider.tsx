'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

export default function PublicProvider({ children }: { children: React.ReactNode }) {
  const [client] = useState(
    () => new QueryClient({ defaultOptions: { queries: { retry: false } } }),
  );
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

export function PublicStatus({ pending }: { pending: boolean }) {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center"
      role="status"
    >
      {pending ? (
        '콘텐츠를 불러오는 중입니다.'
      ) : (
        <>
          <p>콘텐츠를 불러오지 못했습니다.</p>
          <button className="rounded-lg border px-4 py-2" onClick={() => window.location.reload()}>
            다시 시도
          </button>
        </>
      )}
    </main>
  );
}
