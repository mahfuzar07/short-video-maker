import React from 'react';
import {useForm, Controller, SubmitHandler} from 'react-hook-form';

type StyleOption = '4k realistic' | 'Cartoon' | 'Kawaii' | 'Line Art' | 'Collage' | 'Cinematic';
type MusicOption = 'Bladerunner' | 'Another love' | 'Snowfall' | 'Else - Paris';
type VoiceOption = 'Alloy' | 'Echo' | 'Fable' | 'Onyx';

interface FormData {
	script: string;
	style: StyleOption;
	music: MusicOption;
	voice: VoiceOption;
	aspectRatio: string;
}

const VideoGenerator: React.FC = () => {
	const {
		control,
		handleSubmit,
		formState: {errors},
		setValue,
		getValues,
	} = useForm<FormData>({
		defaultValues: {
			script: '',
			style: '4k realistic',
			music: 'Bladerunner',
			voice: 'Echo',
			aspectRatio: '16:9',
		},
	});

	const onSubmit: SubmitHandler<FormData> = (data) => {
		// Handle form submission
		console.log('Form Submitted:', data);
		alert('Video Generated!');
	};

	return (
		<div className="bg-black text-white p-8 w-full">
			<div className="flex flex-col items-center space-y-6">
				{/* Script Section */}
				<div className="w-full max-w-2xl">
					<label htmlFor="script" className="text-lg font-semibold mb-2">
						Script
					</label>
					<Controller
						name="script"
						control={control}
						rules={{required: 'Script is required'}}
						render={({field}) => (
							<>
								<textarea
									id="script"
									{...field}
									className="w-full p-4 bg-gray-800 text-white border border-gray-600 rounded-lg"
									placeholder="Enter your video script here..."
									maxLength={1200}
									rows={4}
								/>
								{errors.script && (
									<span className="text-red-500 text-sm">{errors.script.message}</span>
								)}
							</>
						)}
					/>
					<button type="button" className="bg-purple-600 text-white py-2 px-4 rounded-lg mt-2">
						AI script writer
					</button>
				</div>

				{/* Style Selection */}
				<div className="w-full max-w-2xl">
					<label htmlFor="style" className="text-lg font-semibold mb-2">
						Style
					</label>
					<Controller
						name="style"
						control={control}
						render={({field}) => (
							<div className="flex space-x-4 overflow-x-auto">
								{['4k realistic', 'Cartoon', 'Kawaii', 'Line Art', 'Collage', 'Cinematic'].map(
									(style) => (
										<div
											key={style}
											onClick={() => setValue('style', style as StyleOption)}
											className={`cursor-pointer flex-shrink-0 w-40 h-40 rounded-lg ${
												getValues('style') === style
													? 'border-4 border-purple-600'
													: 'border-2 border-gray-600'
											}`}
										>
											<img
												src={`https://via.placeholder.com/150?text=${style}`}
												alt={style}
												className="w-full h-full object-cover rounded-lg"
											/>
											<p className="text-center mt-2">{style}</p>
										</div>
									),
								)}
							</div>
						)}
					/>
				</div>

				{/* Music Selection */}
				<div className="w-full max-w-2xl">
					<label htmlFor="music" className="text-lg font-semibold mb-2">
						Music Settings
					</label>
					<Controller
						name="music"
						control={control}
						render={({field}) => (
							<div className="flex space-x-4">
								{['Bladerunner', 'Another love', 'Snowfall', 'Else - Paris'].map((music) => (
									<button
										key={music}
										onClick={() => setValue('music', music as MusicOption)}
										className={`flex items-center space-x-2 p-3 rounded-lg ${
											getValues('music') === music ? 'bg-purple-600' : 'bg-gray-700'
										}`}
									>
										<span>{music}</span>
										<i className="fas fa-play text-white"></i>
									</button>
								))}
							</div>
						)}
					/>
				</div>

				{/* Voice Selection */}
				<div className="w-full max-w-2xl">
					<label htmlFor="voice" className="text-lg font-semibold mb-2">
						Voice Selection
					</label>
					<Controller
						name="voice"
						control={control}
						render={({field}) => (
							<div className="flex space-x-4">
								{['Alloy', 'Echo', 'Fable', 'Onyx'].map((voice) => (
									<button
										key={voice}
										onClick={() => setValue('voice', voice as VoiceOption)}
										className={`flex items-center space-x-2 p-3 rounded-lg ${
											getValues('voice') === voice ? 'bg-purple-600' : 'bg-gray-700'
										}`}
									>
										<span>{voice}</span>
									</button>
								))}
							</div>
						)}
					/>
				</div>

				{/* Aspect Ratio */}
				<div className="w-full max-w-2xl">
					<label htmlFor="aspect-ratio" className="text-lg font-semibold mb-2">
						Aspect Ratio
					</label>
					<Controller
						name="aspectRatio"
						control={control}
						render={({field}) => (
							<div className="flex space-x-4">
								{['9:16', '16:9', '1:1'].map((ratio) => (
									<button
										key={ratio}
										onClick={() => setValue('aspectRatio', ratio)}
										className="bg-gray-700 p-3 rounded-lg"
									>
										{ratio}
									</button>
								))}
							</div>
						)}
					/>
				</div>

				{/* Submit Button */}
				<div className="mt-6">
					<button
						onClick={handleSubmit(onSubmit)}
						className="bg-purple-600 text-white py-3 px-6 rounded-lg"
					>
						Generate Video
					</button>
				</div>
			</div>
		</div>
	);
};

export default VideoGenerator;
