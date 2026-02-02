import express from 'express';
import cors from 'cors';
import {config} from 'dotenv';
import { getUsersCon } from './controllers/usersCon.js';
import { getProdsCon } from './controllers/prodsCon.js';
import { deleteProdsCon} from './controllers/prodsCon.js';
import { postProdsCon } from './controllers/prodsCon.js';
import { patchProdsCon } from './controllers/prodsCon.js';

config();

const app = express();
app.use(cors()); 
const PORT = process.env.PORT || 4000;
 
app.get('/users', getUsersCon);
app.get('/products', getProdsCon);
app.delete('/products/:code', deleteProdsCon);
app.post('/products', postProdsCon); 
app.patch('/products', patchProdsCon);

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});

