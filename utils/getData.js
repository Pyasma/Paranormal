import path from 'node:path'
import fs from 'node:fs/promises'

export async function getData() {

    try {
        const pathJSON = path.join('Data','data.json')
        const data = await fs.readFile(pathJSON, 'utf8')
        const parsedData = JSON.parse(data)
        return parsedData
    } catch(err) {
        if (err.code === 'ENOENT') {
            console.warn('data.json not found, starting fresh.')
            return [];
        }else {
            console.error('Failed to read data.json', err);
            throw err;
        }
    }
}