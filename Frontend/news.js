const eventSource = new EventSource('/api/news')

const livecontainder = document.getElementById('news-box')

eventSource.onmessage = (event) => {
    const data = JSON.parse(event.data)
    const story = data.story
    livecontainder.textContent = story
}

eventSource.onerror=()=>{
    console.log("Connection lost. Attempting to reconnect...")
}