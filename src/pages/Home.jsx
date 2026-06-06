import HeroBanner from '@/components/home/HeroBanner';
import CategoryBar from '@/components/home/CategoryBar';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import TrendingDeals from '@/components/home/TrendingDeals';
import OfferBanner from '@/components/home/OfferBanner';

export default function Home() {
  return (
    <div className="page-container py-3 space-y-3 md:space-y-4">
      <HeroBanner />
      <CategoryBar />
      <FeaturedProducts />
      <OfferBanner />
      <TrendingDeals />
    </div>
  );
}
