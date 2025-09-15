import { HeroSection } from '@/app/ui/home/hero-section';

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col">
      <div className="bg-gradient-to-b from-primary-200 to-primary-50 min-h-screen">
          <HeroSection />
      </div>
    </main>
  );
}
