import HomePage from '@/components/home';
import PublicProvider from '@/components/shared/PublicProvider';

export default function Home() {
  return (
    <PublicProvider>
      <HomePage />
    </PublicProvider>
  );
}
