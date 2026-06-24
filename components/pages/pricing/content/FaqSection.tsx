'use client';
import React, {useState} from 'react';

interface FAQ {
	question: string;
	answer: string;
}

const FaqSection: React.FC = () => {
	const [activeIndex, setActiveIndex] = useState<number | null>(0);

	const faqs: FAQ[] = [
		{
			question: 'What is Videomaker?',
			answer: 'Videomaker is a tool that allows you to create professional-quality videos easily.',
		},
		{
			question: 'What is an AI Avatar?',
			answer:
				'AI Avatars are digital presenters powered by artificial intelligence that can help deliver your message in a natural and engaging way. They can speak multiple languages and adapt their style to match your brand voice.',
		},
		{
			question: 'How do I use Videomaker?',
			answer:
				'You can use Videomaker by signing up and following the simple step-by-step process to create videos.',
		},
		{
			question: 'How do I create an AI Avatar?',
			answer:
				'You can use Videomaker by signing up and following the simple step-by-step process to create videos.',
		},
		{
			question: 'What product URLs are supported?',
			answer:
				'You can use Videomaker by signing up and following the simple step-by-step process to create videos.',
		},
		{
			question: 'What types of videos can I create?',
			answer:
				'You can use Videomaker by signing up and following the simple step-by-step process to create videos.',
		},
		{
			question: 'What are the pricing plans?',
			answer:
				'You can use Videomaker by signing up and following the simple step-by-step process to create videos.',
		},
		{
			question: 'What AI technology is used?',
			answer:
				'You can use Videomaker by signing up and following the simple step-by-step process to create videos.',
		},
	];

	const handleToggle = (index: number) => {
		setActiveIndex(activeIndex === index ? null : index);
	};

	return (
		<div className="w-full relative my-20">
			<div className="hero_bg_grad_2"></div>
			<div className="hero_bg_2"></div>
			<div className="container mx-auto  text-white z-[1000]">
				<div className="text-center">
					<h1 className="text2xl md:text-4xl font-bold mb-3">
						Frequently <span className="text-purple-500">asked questions</span>
					</h1>
					<p className="text-center text-gray-300 my-5">
						Can't find the answer you're looking for? Reach out to our customer support team.
					</p>
				</div>

				<div className="space-y-4 max-w-5xl mx-auto mt-10 py-5 z-[1000]">
					{faqs.map((faq, index) => (
						<div key={index} className="border border-gray-800 rounded-lg overflow-hidden text-lg">
							<div
								onClick={() => handleToggle(index)}
								className={`w-full flex justify-between items-center px-5 py-4 text-left hover:bg_card cursor-pointer ${
									activeIndex === index ? 'bg_card' : 'bg-transparent'
								} `}
							>
								<span className="font-medium">{faq.question}</span>
								<span className="text-4xl font-light">{activeIndex === index ? '-' : '+'}</span>
							</div>
							{activeIndex === index && (
								<div className="p-5 bg-transparent text-gray-400">{faq.answer}</div>
							)}
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default FaqSection;
