import { Features } from '@/components/home/Features';
import { Gallery } from '@/components/home/Gallery';
import { HeroBanner } from '@/components/home/HeroBanner';
import { Newsletter } from '@/components/home/Newsletter';
import { RecentEvents } from '@/components/home/RecentEvents';

export default function HomePage() {
  return (
    <div className="space-y-20 sm:space-y-24 pb-20">
      <HeroBanner />
      <Features />
      <RecentEvents />
      <Gallery />
      <Newsletter />
    </div>
  );
}
