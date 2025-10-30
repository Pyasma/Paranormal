export function getContentType(ext){
    const types = {
        ".js" : "text/javascript",
        ".css" :  "text/css",
        ".json" : "application/json",
        ".png" : "image/png",
        ".jpg" : "image/jpeg",
        ".gif" : "images/gif",
        ".svg" : "images/svg+xml"
    }

    return types[ext.toLowerCase()] || "text/html"
}