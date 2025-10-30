//handleGet
import { sendResponse } from "../utils/sendResponse.js";
import { getData } from "../utils/getData.js";
import { parseJSONBody } from "../utils/parseJSONBody.js";
import { addNewSighting } from "../utils/addNewSighting.js";
import { sanitizeData } from "../utils/sanitizaCode.js";
import { sightingEvents } from "../events/sightingsEvents.js";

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