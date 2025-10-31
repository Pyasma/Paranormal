
import { sendResponse } from "../utils/sendResponse.js";
import { getData } from "../utils/getData.js";
import { parseJSONBody } from "../utils/parseJSONBody.js";
import { addNewSighting } from "../utils/addNewSighting.js";
import { sanitizeData } from "../utils/sanitizaCode.js";
import { sightingEvents } from "../events/sightingsEvents.js";
import {stories} from '../Data/stories.js'

//handleGet
export async function handleGet(res) {

    const data = await getData();
    const StringifyData  = JSON.stringify(data)
    return sendResponse(res, 'application/json' ,StringifyData, 200);

}

//handlePost
export async function handlePost(req, res) {
    try {
        const parsedBody = await  parseJSONBody(req)
        const sanitizeBody = sanitizeData(parsedBody)
        await addNewSighting(sanitizeBody)

        sightingEvents.emit('sighting-added', sanitizeBody)
        sendResponse(res,'application/json', JSON.stringify(sanitizeBody),201)
    } catch (err) {
        sendResponse(res, 'application/json', JSON.stringify({error:err}), 400)
    }
}
//handleNews
export async function handleNews(req,res) {
    res.statusCode = 200
    res.setHeader('Content-Type','text/event-stream')
    res.setHeader('Cache-Control','no-cache')
    res.setHeader('Connection','keep-alive')

    res.write(`data: ${JSON.stringify({ event: 'connected', story: 'Waiting for updates...' })}\n\n`);

    setInterval(()=> {
        let randomIndex = Math.floor(Math.random()*stories.length)
        res.write(`data: ${JSON.stringify({
            event:'new-update',
            story:stories[randomIndex]
        })}\n\n`)
        res.flush?.();    
    }, 3000)
}