'use client';
import React, {useEffect, useState} from 'react';
import AssetCard from './AssetCard';

interface Asset {
	id: string;
	image: string;
	[key: string]: any;
}

export default function AssetsSelection({images, onSeletectedAssets}) {
	const [assets, setAssets] = useState<Asset[]>([]);

	const [selectedAssetIds, setSelectedAssetIds] = useState<string[]>([]);
	// console.log(selectedAssetIds);
	useEffect(() => {
		updateAssets();
	}, [images]);

	useEffect(() => {
		onSeletectedAssets(selectedAssetIds.map((x) => assets.find((y) => y.id == x)?.image));
	}, [selectedAssetIds]);

	const updateAssets = () => {
		const imgList: Asset[] = [];
		images.map((img, idx) => {
			imgList.push({id: idx, image: img});
		});

		setAssets((pre) => imgList);
	};

	const handleSelect = (id: string) => {
		if (selectedAssetIds.includes(id)) {
			setSelectedAssetIds(selectedAssetIds.filter((selectedId) => selectedId !== id));
		} else {
			setSelectedAssetIds([...selectedAssetIds, id]);
		}
	};

	const handleSelectAll = () => {
		const allIds = assets.map((asset) => asset.id);
		setSelectedAssetIds(allIds);
	};

	const handleUnselectAll = () => {
		setSelectedAssetIds([]);
	};

	const handleDeleteAll = () => {
		const remainingAssets = assets.filter((asset) => !selectedAssetIds.includes(asset.id));
		setAssets([]);
		setSelectedAssetIds([]);
	};
	const handleDelete = (id: string) => {
		setAssets(assets.filter((asset) => asset.id !== id));
		setSelectedAssetIds(selectedAssetIds.filter((selectedId) => selectedId !== id));
	};

	return (
		<div className="w-full gap-5 shadow rounded overflow-x-hidden sticky top-0 mt-5">
			<div className="flex items-center justify-between w-full px-2">
				<h5 className="text-sm font-semibold text-slate-300">
					Confirm the assets you want to use. Higher-quality clips and images result in better
					results.
				</h5>
			</div>
			<div className="flex items-center justify-end gap-2 w-full px-2 mt-3">
				<button
					onClick={handleSelectAll}
					className="inline-flex items-center justify-center whitespace-nowrap gap-2.5 select-none transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed text-xs bg-highlight hover:bg-content rounded-md px-3 py-2 text-slate-300"
				>
					<div>Select all</div>
				</button>
				<button
					onClick={handleUnselectAll}
					className="inline-flex items-center justify-center whitespace-nowrap gap-2.5 select-none transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed text-xs bg-highlight hover:bg-content rounded-md px-3 py-2 text-slate-300"
				>
					<div>Unselect all</div>
				</button>
				<button
					onClick={handleDeleteAll}
					className="inline-flex items-center justify-center whitespace-nowrap gap-2.5 select-none transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed text-xs bg-highlight hover:bg-content rounded-md px-3 py-2 text-red-500"
				>
					<div>Delete all</div>
				</button>
			</div>
			<div className="grid lg:grid-cols-3 grid-cols-2 gap-3 p-2 mt-5">
				{assets.map((asset, idx) => (
					<AssetCard
						key={asset.id}
						asset={asset}
						selected={selectedAssetIds.includes(asset.id)}
						onSelect={() => handleSelect(asset.id)}
						onDelete={() => handleDelete(asset.id)}
					/>
				))}
			</div>
		</div>
	);
}
