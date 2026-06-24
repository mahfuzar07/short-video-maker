import React, {useState} from 'react';
import {Form, Input, Upload, Button, message, Card, Avatar} from 'antd';
import {UserOutlined, MailOutlined, UploadOutlined} from '@ant-design/icons';
import { FcGoogle } from 'react-icons/fc';
import TextInput from '@/components/common/input/TextInput';

interface UserData {
	name: string;
	email: string;
	image: string;
}

const UserProfileEdit: React.FC = () => {
	const [form] = Form.useForm();
	const [imageUrl, setImageUrl] = useState<string>('');

	// Mock initial user data
	const initialUserData: UserData = {
		name: 'John Doe',
		email: 'john.doe@example.com',
		image: 'https://example.com/avatar.jpg',
	};

	const onFinish = (values: UserData) => {
		console.log('Updated user data:', values);
		message.success('Profile updated successfully!');
	};

	const handleImageUpload = (info: any) => {
		if (info.file.status === 'done') {
			setImageUrl(info.file.response.url);
			message.success(`${info.file.name} file uploaded successfully`);
		} else if (info.file.status === 'error') {
			message.error(`${info.file.name} file upload failed.`);
		}
	};

	return (
		<div className="relative">
			<div className="hero_bg_1"></div>
			<div className="hero_bg_grad_1"></div>
			<div className="hero_bg_2"></div>
			<div className="container mx-auto flex items-center justify-center text-white min-h-screen">
				<div className="flex flex-col md:flex-row w-full sm:gap-5">
					{/* Left Section */}
					<div className="w-full md:w-1/2 max-w-md mx-auto md:px-5 px-3 md:py-10 py-5 bg_card shadow_3 rounded-lg">
						{/* <h1 className="text-4xl font-semibold mb-6 text-center">Sign In To Your Account</h1> */}
						<form className="">
							{/* Email Input */}
							<TextInput col label="Name" placeholder="Enter your email" />
							<TextInput col label="Email address" placeholder="Enter your email" />
							<TextInput col label="Password" placeholder="Enter your password" />

							{/* <div className="text-sm mb-6">
								<a href="#" className="text-purple-400 hover:underline">
									Forgot password?
								</a>
							</div> */}

							{/* Sign In Button */}
							<button
								type="submit"
								className="w-full py-2.5 rounded-full border border-purple-600  bg-purple-600/20 hover:bg-purple-700 text-white  text-center"
							>
								Sign In
							</button>

							{/* Sign Up Link */}
							

							
						</form>
					</div>

				</div>
			</div>
		</div>
	);
};

export default UserProfileEdit;
