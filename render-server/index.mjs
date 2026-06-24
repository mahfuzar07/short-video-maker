import {renderVideo} from '@revideo/renderer';
import {v4 as uuidv4} from 'uuid';
import express from 'express';
import fs from 'fs';
import path from 'path';

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
	res.status(200).send(`Hello World!`);
});

function logProgressToConsole(id, progress) {
	console.log(`[${id}] Progress: ${(progress * 100).toFixed(1)}%`);
}

app.post('/render', async (req, res) => {
	try {
		const {type, variables} = req.body;
		const jobId = uuidv4();

		console.log('Rendering video...');
		
		const projectFile =
			type == 'PRODUCT' ? '../revideo/product-promo/project.ts' : '../revideo/yt-short/project.ts';
		const renderfile = await renderVideo({
			projectFile: projectFile,
			variables,
			settings: {
				outFile: `${jobId}.mp4`,
				logProgress: false,
				progressCallback: logProgressToConsole,
			},
		});
		console.log('Finished rendering');
		console.log(`Rendered video to ${renderfile}`);

		const outputFilePath = path.join(process.cwd(), `./${renderfile}`);

		if (fs.existsSync(outputFilePath)) {
			res.json({file: renderfile}); // alternatively (and recommended), upload file to a bucket
		} else {
			res.status(500).send('Rendered video not found');
		}
	} catch (err) {
		console.error('Error rendering video:', err);
		res.status(500).send('Error rendering video');
	}
});

const port = parseInt(process.env.PORT) || 8000;
app.listen(port, () => {
	console.log(`listening on port ${port}`);
});
