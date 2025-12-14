import { Suspense } from 'react';
import InvitationPage from './InvitationPage';

// This is a Server Component by default
export default function Page() {
  // A simple loading UI to show while the client component loads
  const fallbackUI = (
    <div className="fixed top-0 left-0 w-full h-full bg-[#1a1a1c] flex items-center justify-center">
      <p className="text-white">Loading...</p>
    </div>
  );

  return (
    <Suspense fallback={fallbackUI}>
      <InvitationPage />
    </Suspense>
  );
}