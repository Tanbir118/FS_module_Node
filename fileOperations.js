
import { promises as fs } from 'fs';
const filePath = './data.txt';

export async function readFileData() {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        if (data.trim() === '') {
            console.log('File is empty.\n');
        } else {
            console.log('File Content:\n' + data + '\n');
        }
    } catch (err) {
        if (err.code === 'ENOENT') {
            console.log('File not found. Creating a new one with default content.\n');
            await fs.writeFile(filePath, 'This is the original content.\n');
            console.log('Created file with default content.\n');
        } else {
            console.error('Error reading file:', err.message);
        }
    }
}

export async function appendFileData() {
    try {
        await fs.appendFile(filePath, 'This is Appended data\n');
        console.log('Appending data...\n');
    } catch (err) {
        console.error('Error appending to file:', err.message);
    }
}
