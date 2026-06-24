'use client';
import React, {useEffect, useState} from 'react';
import ScriptCard from '../content/ScriptCard';

interface Asset {
	id: string;
	title: string;
	text: string;
	[key: string]: any;
}

export default function SelectScript({scripts, setScript}) {
	const [assets, setAssets] = useState<Asset[]>([]);
	const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);

	const updateAssets = () => {
		const _scripts = [];
		if (scripts) {
			scripts.map((x, idx) => {
				_scripts.push({id: idx, title: x.motive, text: x.script});
			});

			setAssets(_scripts);
		}
	};

	useEffect(() => {
		updateAssets();
	}, [scripts]);

	const handleSelect = (id: string) => {
		setSelectedAssetId((prev) => (prev === id ? null : id));
	};

	const triggerSetScript = () => {
		if (scripts[selectedAssetId]) setScript(scripts[selectedAssetId].script);
	};
	useEffect(() => {
		triggerSetScript();
	}, [selectedAssetId]);

	return (
		<div className="w-full gap-5 shadow rounded overflow-x-hidden">
			<div className="grid grid-cols-2 gap-5 p-2 mt-5">
				{assets.map((asset) => (
					<ScriptCard
						key={asset.id}
						asset={asset}
						selected={selectedAssetId === asset.id}
						onSelect={() => handleSelect(asset.id)}
					/>
				))}
			</div>
		</div>
	);
}
