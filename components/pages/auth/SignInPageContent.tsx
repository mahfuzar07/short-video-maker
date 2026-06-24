'use client';
import TextInput from '@/components/common/input/TextInput';
import Image from 'next/image';
import React from 'react';
import {useSession, signIn, signOut} from 'next-auth/react';
import {FcGoogle} from 'react-icons/fc';
import Link from 'next/link';
import Navbar from '@/components/common/navbar/Navbar';

const SignInPageContent = () => {
	const {data: session} = useSession();
	console.log('session====>', session);

	return (
		<div className="relative">

			<div className="hero_bg_1"></div>
			<div className="hero_bg_grad_1"></div>
			<div className="hero_bg_2"></div>
			<div className="container mx-auto flex items-center justify-center text-white min-h-screen">
				<div className="flex flex-col md:flex-row w-full sm:gap-5">
					{/* Left Section */}
					<div className="w-full md:w-1/2 max-w-md mx-auto md:px-5 px-3 md:py-10 py-5 bg_card shadow_3 rounded-lg">
						<h1 className="text-4xl font-semibold mb-6 text-center">Sign In To Your Account</h1>
						<form className="">
							{/* Email Input */}
							<TextInput col label="Email address" placeholder="Enter your email" />
							<TextInput col label="Password" placeholder="Enter your password" />

							<div className="text-sm mb-6">
								<a href="#" className="text-purple-400 hover:underline">
									Forgot password?
								</a>
							</div>

							{/* Sign In Button */}
							<button
								type="submit"
								className="w-full py-2.5 rounded-full border border-purple-600  bg-purple-600/20 hover:bg-purple-700 text-white  text-center"
							>
								Sign In
							</button>

							{/* Sign Up Link */}
							<div className="text-center mt-4 text-sm">
								<span> Don’t have an account ? </span>{' '}
								<Link href="/signup" className="text-purple-400 hover:underline">
									Sign up
								</Link>
							</div>

							{/* Divider */}
							<div className="flex items-center gap-2 my-4">
								<hr className="flex-grow border-gray-600" />
								<span className="text-gray-400 text-sm">Or continue with</span>
								<hr className="flex-grow border-gray-600" />
							</div>

							{/* Google Button */}
							<button
								type="button"
								onClick={() => signIn('google', {callbackUrl: "/app/dashboard"})}
								className="w-full py-2.5 rounded-full border border-gray-600 text-white flex items-center justify-center gap-2 hover:bg-highlight"
							>
								<FcGoogle />
								<span>Google</span>
							</button>
						</form>
					</div>

					{/* Right Section */}
					<div className="hidden md:w-1/2 relative md:flex items-center justify-center">
						<div className="flex items-center justify-center absolute inset-0 mt-10">
							<div className="bg-gradient-to-br from-pink-500 to-purple-500 rounded-xl h-[550px] transform rotate-[-60deg] w-[400px] opacity-50"></div>
						</div>
						<div className="relative w-[350px] h-[350px] object-cover rounded-lg rotate-[-10deg]">
							<Image
								src="/ai/image_9.jpg"
								fill
								alt="Abstract"
								className="w-full h-full object-cover rounded-md"
							/>
						</div>
						<div className="relative w-[280px] h-[350px] object-cover rounded-lg ml-[-180px] mt-[180px]">
							<Image
								src="/ai/image_1.jpg"
								fill
								alt="Abstract"
								className="w-full h-full object-cover rounded-md"
							/>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SignInPageContent;
