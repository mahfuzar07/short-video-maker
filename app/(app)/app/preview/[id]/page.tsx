import PreviewPageContent from '@/components/pages/preview/PreviewPageContent';
import {useEffect, useState} from 'react';
import {getRenderData} from './actions';
import prisma from '@/lib/prisma';

export default function PreviewPage({params}) {
	const {id} = params;

	return (
		<>
			<PreviewPageContent id={id} />
		</>
	);
}
