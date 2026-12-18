import ScrollToTopButton from '@/components/projects/ScrollToTopButton';
import PublicProvider from '@/components/shared/PublicProvider';

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <PublicProvider>
      {children}
      <ScrollToTopButton />
    </PublicProvider>
  );
}
