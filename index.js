// index.js
import { readFileData, appendFileData } from './fileOperations.js';

console.log('Initial File Content:');
await readFileData();

await appendFileData();

console.log('Updated File Content:');
await readFileData();
