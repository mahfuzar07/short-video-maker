'use client';
import CharacterCountTextarea from '@/components/common/input/CharacterCountTextarea';
import {RootState} from '@/redux/store';
import React, {useState} from 'react';
import {FaClock, FaPlus, FaUser} from 'react-icons/fa';
import {FaClapperboard} from 'react-icons/fa6';
import {GiClapperboard} from 'react-icons/gi';
import {RiRobot2Line} from 'react-icons/ri';
import {useDispatch, useSelector} from 'react-redux';

export default function ScriptSection() {
	const dispatch = useDispatch();
	const {script} = useSelector(
		(state: RootState) => state.createVideo,
	);

	return (
		<div>
			<div
				className="relative z-10 flex items-center gap-1.5 rounded-full cursor-pointer transition-all duration-300 text-sm font-bold  text-white
			 text-white/100 hover:text-white/100"
			>
				<div className="bg-highlight p-1.5 rounded">
					<GiClapperboard />
				</div>

				<h5 className="text-2xl font-semibold">Script</h5>
			</div>
			<div className="mt-3">
				<CharacterCountTextarea />
			</div>
		</div>
	);
}
