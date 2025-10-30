export function sendResponse(res, contentType,payload, statuscode){
        res.statusCode=statuscode
        res.setHeader('Content-Type',contentType)
        res.end(payload)
}