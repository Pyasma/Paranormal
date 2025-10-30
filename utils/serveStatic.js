import path from 'node:path'
import fs from 'node:fs/promises'
import { sendResponse } from './sendResponse.js'
import { getContentType } from './getContentType.js'

export async function serveStatic( req, res, dir){
    const publicDir = path.join(dir, 'Frontend')

    const pathToResource = path.join(
        publicDir,
        req.url==='/' ? 'index.html' : req.url)
    const ext = path.extname(pathToResource)
    const contentType = getContentType(ext)
    try {

        const content = await fs.readFile(pathToResource)

        
        sendResponse(res, contentType,content,200)
    } catch (err) {
        if (err.code === 'ENOENT'){
            const content = await fs.readFile(path.join(publicDir, '404.html'))
            sendResponse(res, 'text/html', content, 404)
        } else {
            sendResponse(res, 'text/html', "Internal Server Error", 500)
        }

    }
}
