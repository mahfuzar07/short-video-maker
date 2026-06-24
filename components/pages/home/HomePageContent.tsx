'use client';
import AvatarSection from './content/AvatarSection';
import Footer from './content/Footer';
import FooterTopSection from './content/FooterTopSection';
import HeroSection from './content/HeroSection';
import SliderSection from './content/SliderSection';
import SolutionSection from './content/SolutionSection';
import TrendingReelsMakerSection from './content/TrendingReelsMakerSection';
import VideoGenerationSection from './content/VideoGenerationSection';
import VideoMakerInfoSection from './content/VideoMakerInfoSection';

export default function HomePageContent() {
	return (
		<>
			<div className="min-h-screen m-auto items-center justify-center flex flex-col gap-y-4">
				<HeroSection />
				<SliderSection />
				<TrendingReelsMakerSection />
				<VideoMakerInfoSection />
				<AvatarSection />
				<VideoGenerationSection />
				<SolutionSection />
				<FooterTopSection gradient />
				<Footer />
			</div>
		</>
	);
}
