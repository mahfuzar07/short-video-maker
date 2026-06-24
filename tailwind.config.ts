/* eslint-disable naming-convention */
import type {Config} from 'tailwindcss';

const config: Config = {
	content: [
		'./pages/**/*.{js,ts,jsx,tsx,mdx}',
		'./components/**/*.{js,ts,jsx,tsx,mdx}',
		'./app/**/*.{js,ts,jsx,tsx,mdx}',
	],
	theme: {
		extend: {
			colors: {
				background: '#ffffff',
				foreground: '#171717',
				primary: '#0C0A09',
				content: '#18181B',
				highlight: '#262626',
				hovar: '#1F4662',
				secondary: '#09090B',

				gray: {
					50: '#FAFAFA',
					100: '#F3F3F3',
					200: '#E5E5E5',
					300: '#C7C7C7',
					400: '#ACACAC',
					500: '#808080',
					600: '#5F5F5F',
					700: '#4E4E4E',
					800: '#373737',
					900: '#2A2A2A',
					950: '#151515',
				},
			},

			spacing: {
				sidebar: '220px',
				header: '60px',
				calcwidth: 'calc(100vw - 220px)',
				calcContent: 'calc(100vh - 60px)',
			},
		},
	},
};
export default config;
