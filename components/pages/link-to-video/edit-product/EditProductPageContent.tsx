'use client';
import TextAreaInput from '@/components/common/input/TextAreaInput';
import TextInput from '@/components/common/input/TextInput';
import {Button, Modal, Spin, Form, message, Upload, Select, Input, Typography, Tag} from 'antd';
import Link from 'next/link';
import {PlusOutlined, InboxOutlined} from '@ant-design/icons';
import React, {useState, ChangeEvent, useEffect} from 'react';
import DragUploader from '@/components/common/input/DragUploader';
import AssetsSeelction from './content/AssetsSeelction';
import {RequiredMark} from 'antd/es/form/Form';
import {z} from 'zod';
import useNotify from '@/lib/hooks/useNotify';
import {saveProductSettings} from '@/actions/product-settings';
import {useRouter} from 'next/navigation';
const {Dragger} = Upload;

interface ProductEditForm {
	name: string;
	desc: string;
	brand_name: string;
}

const EditProductPageContent: React.FC = ({urlData}) => {
	const router = useRouter();

	const [form] = Form.useForm<ProductEditForm>();
	const [value, setValue] = useState<string>('');
	const [productData, setProductData] = useState();
	const [selectedImages, setSelectedImages] = useState([]);

	const {notify} = useNotify();

	const handleOnSeletectedAssets = (items) => {
		console.log(items);
		setSelectedImages(items);
	};
	const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		setValue(value);
	};

	const submitForm = async (formData) => {
		try {
			formData.images = selectedImages;
			console.log(formData);
			const formSchema = z.object({
				name: z.string(),
				desc: z.string(),
				images: z.string().array().min(3, 'You must select at least 3 images'),
				brand_name: z.string().nullable(),
			});

			const validatedData = formSchema.parse(formData);

			console.log(validatedData);
			// return false;

			const saveStatus = await saveProductSettings(urlData.id, validatedData);
			if (saveStatus) {
				notify('success', 'Success!', 'Your operation was successful.');
				router.push(`/app/link-to-video/generate-script/${urlData.id}`);
			} else {
				throw Error('Operation was unsuccessful, try again!');
			}
		} catch (error) {
			if (error instanceof z.ZodError) {
				// Handle validation errors
				console.error({errors: error.errors});
				notify('error', 'Error!', error.errors[0].message);
			} else {
				notify('error', 'Error!', 'Something went wrong. Please try again.');
			}
		}
	};

	useEffect(() => {
		console.log({urlData});
		setProductData(urlData.data);
	}, [urlData]);

	useEffect(() => {
		console.log(productData);
		// setProductData(urlData.data);
	}, [productData]);

	return (
		<div className="h-full w-full lg:px-5 px-2 py-5 mx-auto">
			<h1 className="lg:text-3xl text-2xl font-bold text-center">Add media and product details</h1>
			{productData && (
				<Form
					layout="vertical"
					disabled={!productData}
					form={form}
					onFinish={submitForm}
					initialValues={{name: productData?.title}}
					autoComplete="off"
				>
					<div className="grid grid-cols-1 lg:grid-cols-5 mt-5 w-full pb-14">
						<div className="lg:col-span-3 col-span-1 lg:pr-10 pr-0">
							<Form.Item
								name="name"
								label={
									<h6 className="font-semibold text-sm text-slate-200 line-clamp-1 overflow-hidden">
										Product Title
									</h6>
								}
								// className="font-semibold text-sm text-slate-200 line-clamp-1 overflow-hidden"
								initialValue={productData?.title}
								required
							>
								<Input className="custom_input" placeholder="Basic usage" />
								{/* <TextInput label="Product name"  col /> */}
							</Form.Item>

							<Form.Item
								name="desc"
								label={
									<h6 className="font-semibold text-sm text-slate-100 line-clamp-1 overflow-hidden">
										Product Description
									</h6>
								}
								initialValue={productData?.description}
								required
							>
								{/* <TextAreaInput label="Product description" col /> */}
								<Input.TextArea className="custom_input" rows={4} />
							</Form.Item>

							<Form.Item
								name="brand_name"
								label={
									<h6 className="font-semibold text-sm text-slate-200 line-clamp-1 overflow-hidden">
										Brand Name
										<Tag bordered={false}>optional</Tag>
									</h6>
								}
								initialValue=""
							>
								<Input className="custom_input" />
							</Form.Item>
							{/* <div className="grid grid-cols-2">
							<TextInput label="Price" optional placeholder="Example: $19.69" col />
							<TextInput
								label="Promotional details"
								optional
								placeholder="Example: buy 1 get 1 free"
								col
							/>
						</div> */}
						</div>
						<div className="lg:col-span-2 bg-secondary col-span-1 p-2 pb-20 lg:pb-0 lg:border-l border-slate-800">
							<div className="flex items-start justify-center w-full">
								{/* <DragUploader hideLabel /> */}
								<div className="flex items-center justify-center">
									<Upload
										listType="picture-card"
										showUploadList={false}
										className="custom_uploader"
									>
										<div>
											<PlusOutlined />
											<div style={{marginTop: 5}}>Add Logo</div>
										</div>
									</Upload>
								</div>
							</div>
							<AssetsSeelction
								images={productData?.images}
								onSeletectedAssets={handleOnSeletectedAssets}
							/>
						</div>
					</div>
				</Form>
			)}

			<div className="text-sm w-max flex items-center gap-5 fixed bottom-1 left-1/2 transform -translate-x-1/2  lg:-translate-x-1/4 z-[1000]">
				<Link
					href="/app/link-to-video/video-setting"
					className="inline-flex items-center justify-center whitespace-nowrap gap-2.5 select-none text-label-md text-color-title transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed data-[loading=true]:cursor-progress disabled:text-color-disable bg-highlight hover:bg-content h-12 rounded-xl px-3 w-[152px]"
				>
					<div>Back</div>
				</Link>
				<button
					// href="/app/link-to-video/generate-script"
					onClick={(e) => form.submit()}
					className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap gap-2.5 select-none text-label-md text-color-title transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed data-[loading=true]:cursor-progress disabled:text-color-disable bg-indigo-500 hover:bg-indigo-600 h-12 rounded-xl px-3 w-[152px]"
				>
					<div>Next</div>
				</button>
			</div>
		</div>
	);
};

export default EditProductPageContent;
