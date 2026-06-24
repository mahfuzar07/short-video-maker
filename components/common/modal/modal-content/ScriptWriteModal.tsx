'use client';
import React, {useState} from 'react';
import {Button, Modal, Select, Form, Radio} from 'antd';
import {useDispatch, useSelector} from 'react-redux';
import {closeModal, openModal} from '@/redux/slices/layoutSlice';
import {RootState} from '@/redux/store';
import {IoSparkles} from 'react-icons/io5';
import {FaMusic} from 'react-icons/fa';
import axios from 'axios';
import {setScript} from '@/redux/slices/createVideoSlice';
// import {SubmitHandler, useForm} from 'react-hook-form';

interface IFormInput {
	topic: String;
	time: Number;
	lang: String;
}

export default function ScriptWriteModal() {
	const [value, setValue] = useState<string>('');
	const [selectedDuration, setSelectedDuration] = useState<number>(0);
	const [selectedLanguage, setSelectedLanguage] = useState<string>('1');
	const dispatch = useDispatch();
	const {isModalOpen, modalType} = useSelector((state: RootState) => state.layout);

	const [form] = Form.useForm();
	// const {register, handleSubmit} = useForm<IFormInput>({
	// 	defaultValues: {
	// 		topic: '',
	// 		lang: 'en',
	// 	},
	// });

	const durationList = [
		{label: '30s', value: 30},
		{label: '1m', value: 60},
		{label: '1:30m', value: 90},
		{label: '2m', value: 120},
	];

	const handleLanguageChange = (value: string) => {
		setSelectedLanguage(value);
		console.log(`selected ${value}`);
	};

	const handleDurationSelect = (index: number) => {
		setSelectedDuration(index === selectedDuration ? 0 : index);
	};

	const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
		const text = event.target.value;
		setValue(text);
	};

	const handleCancel = () => {
		dispatch(closeModal());
	};

	const handleCreate = (key: string) => {
		dispatch(openModal(key));
	};

	const onOk = async () => {
		form.submit();
	};

	const onSubmit = (data: any) => {
		console.log(data);

		const formData = {
			topic: data.topic,
			lang: data.lang,
			time: data.time,
		};

		axios
			.post('/api/generate/script', formData)
			.then((res) => {
				console.log(res.data);
				if (res.data?.script) {
					dispatch(setScript(res.data?.script));
					form.resetFields();
				}
			})
			.finally(() => {
				dispatch(closeModal());
			});
	};

	return (
		<Modal
			open={isModalOpen && modalType === 'script-write'}
			onCancel={handleCancel}
			// onOk={onOk}
			footer={
				<div className="flex items-center justify-between w-full px-5 py-4 border-t border-slate-700">
					<button
						onClick={handleCancel}
						className="border-none outline-none flex items-center gap-2 px-5 py-2 text-sm bg-highlight text-white font-semibold rounded-full hover:bg-highlight"
					>
						Cancel
					</button>
					<button
						onClick={(e) => onOk()}
						className="border-none outline-none flex items-center gap-2 px-5 py-2 text-sm bg-purple-500 text-white font-semibold rounded-full hover:bg-highlight"
					>
						<IoSparkles /> <span>Generate Script</span>
					</button>
				</div>
			}
			closable={false}
			centered
		>
			<div className="p-5">
				<h6 className="text-base font-bold">Generate Script with AI</h6>
				<Form form={form} onFinish={onSubmit} initialValues={{lang: 'en', time: 60}}>
					<div className="mt-5 pb-5">
						<Form.Item
							name="topic"
							// label="Topic"
							tooltip="This is a required field"
							rules={[{required: true}]}
						>
							<textarea
								// name="the-textarea"
								id="the-textarea"
								value={value}
								placeholder="Enter a prompt for your video script, e.g. 'Create a video about Apollo Missions'"
								autoFocus
								// onChange={handleChange}
								className="w-full bg-content min-h-[180px] resize-none rounded-lg border border-slate-600 pt-3 px-3  pb-10 text-slate-200 focus:outline-none focus:ring-1 focus:ring-slate-600"
							/>
						</Form.Item>

						<div className="mt-5">
							<div className="grid grid-cols-2 gap-5">
								{/* language section  */}
								<div className="col-span-1">
									<div className="relative z-10 flex items-center gap-1.5 rounded-full cursor-pointer transition-all duration-300 text-sm font-bold text-white bg-primary">
										<div className="bg-content p-1.5 rounded">
											<FaMusic />
										</div>
										<h5 className="text-base font-semibold">Language</h5>
									</div>
									<div className="mt-3">
										<Form.Item
											name="lang"
											// label="lang"
											tooltip="This is a required field"
											rules={[{required: true}]}
										>
											<Select
												showSearch
												// defaultValue={selectedLanguage}
												placeholder="Select Language"
												optionFilterProp="label"
												className="w-full"
												// onChange={handleLanguageChange}
												filterSort={(optionA, optionB) =>
													(optionA?.label ?? '')
														.toLowerCase()
														.localeCompare((optionB?.label ?? '').toLowerCase())
												}
												options={[
													{
														value: 'en',
														label: 'English',
													},
													{
														value: 'fr',
														label: 'French',
													},
													{
														value: 'hi',
														label: 'Hindi',
													},
												]}
											/>
										</Form.Item>
									</div>
								</div>
								{/* Duration section  */}
								<div className="col-span-1">
									<div className="relative z-10 flex items-center gap-1.5 rounded-full cursor-pointer transition-all duration-300 text-sm font-bold text-white bg-primary">
										<div className="bg-content p-1.5 rounded">
											<FaMusic />
										</div>
										<h5 className="text-base font-semibold">Duration</h5>
									</div>

									<div className="grid mt-3">
										<Form.Item
											name="time"
											// label="topic"
											tooltip="This is a required field"
											rules={[{required: true}]}
										>
											<Radio.Group
												options={durationList}
												// onChange={onChange4}
												// value={value4}
												optionType="button"
												buttonStyle="solid"
												className='custome_radio'
												// defaultValue={30}
											/>
										</Form.Item>
									</div>
								</div>
							</div>
						</div>
					</div>
				</Form>
			</div>
		</Modal>
	);
}
