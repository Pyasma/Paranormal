import { getData } from "./getData.js";
import path from 'node:path'
import fs from 'node:fs/promises';

export async function addNewSighting(newSighthing) {
    try {
        const data = await getData();
        const resolvedSighting = await newSighthing
        data.push(resolvedSighting)
        console.log('First element type:', typeof data[0], data[0]);
        console.log('New sighting type:', typeof newSighthing, newSighthing);

        const pathJSON = path.join('Data','data.json')
        await fs.writeFile(pathJSON,JSON.stringify(data, null, 2), 'utf8')
    } catch (err) {
        throw new Error(err) 
    }  
}