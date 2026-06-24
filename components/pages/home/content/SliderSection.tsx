import React from 'react';
import {Swiper, SwiperSlide} from 'swiper/react';
import {Navigation} from 'swiper/modules';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/navigation';
import { FaChevronRight, FaChevronLeft } from 'react-icons/fa6';

const SliderSection = () => {
	const slides = [
		{id: 1, name: 'Xiaomara', image: '/ai/image_5.jpg'},
		{id: 2, name: 'Xiaomara', image: '/ai/image_5.jpg'},
		{id: 3, name: 'Xiaomara', image: '/ai/image_5.jpg'},
		{id: 4, name: 'Marry', image: '/ai/image_5.jpg'},
		{id: 5, name: 'Marry', image: '/ai/image_5.jpg'},
		{id: 6, name: 'Marry', image: '/ai/image_5.jpg'},
	];
	return (
		<section className="relative text-white py-20 flex items-center justify-center px-6">
			<div className="container mx-auto">
				<div className="w-full">
					<Swiper
						spaceBetween={10}
						slidesPerView={5}
						modules={[Navigation]}
						navigation={{
							nextEl: '.button_next_slide',
							prevEl: '.button_prev_slide',
						}}
					>
						{slides.map((slide) => (
							<SwiperSlide key={slide.id}>
								<div className="relative bg-gradient-to-b from-transparent to-gray-900 rounded-xl shadow-lg shadow-slate-800 overflow-hidden ring-2 ring-slate-500">
									<img src={slide.image} alt={slide.name} className="object-cover w-full h-80" />
									<div className="absolute bottom-3 w-[80%] inset-x-0 mx-auto rounded text-sm p-3 text-white text-center bg-black/80">
										{slide.name}
									</div>
								</div>
							</SwiperSlide>
						))}
						<div className="slider_button">
							<div className="button_prev_slide">
								<FaChevronLeft />
							</div>
							<div className="button_next_slide">
								<FaChevronRight />
							</div>
						</div>
					</Swiper>
				</div>
			</div>
		</section>
	);
};

export default SliderSection;
