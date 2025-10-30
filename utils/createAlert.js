export async function createAlert(sighting) {
    const resolvedsighting = await sighting
    console.log(`Send alert to Ghost Hunters in ${resolvedsighting.location}`)
}