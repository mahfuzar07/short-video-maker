import Footer from '../home/content/Footer';
import FooterTopSection from '../home/content/FooterTopSection';
import FaqSection from './content/FaqSection';
import HeroSection from './content/HeroSection';

export default function PricingPageContent() {
	return (
		<>
			<div className="min-h-screen m-auto items-center justify-center flex flex-col gap-y-4">
				<HeroSection />
				<FaqSection />
				<FooterTopSection gradient={false} />
				<Footer />
			</div>
		</>
	);
}
