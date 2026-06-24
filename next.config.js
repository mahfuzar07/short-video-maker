module.exports = {
	crossOrigin: 'anonymous',
	images: {
		remotePatterns: [
			{
				protocol: 'http',
				hostname: '**',
			},
			{
				protocol: 'https',
				hostname: '**',
			},
		],
	},
	async headers() {
		return [
			{
				source: '/assets/:path*',
				headers: [{key: 'Access-Control-Allow-Origin', value: '*'}],
			},
			{
				source: '/sounds/:path*',
				headers: [{key: 'Access-Control-Allow-Origin', value: '*'}],
			},
		];
	},
};
