const searchInput = document.getElementById('searchInput');
const displayBox = document.getElementById('dataDisplay');

// Create an empty variable to hold our countdown timer
let debounceTimer;

// The core Fetch function
async function fetchWikipediaData(searchTerm) {
    // If the search bar is empty, reset the box and stop
    if (!searchTerm) {
        displayBox.textContent = "Start typing a topic to fetch data from the live server.";
        return;
    }

    displayBox.textContent = "Fetching live data...";
    const apiUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${searchTerm}`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        // Check if Wikipedia actually found a good match
        if (data.type === "https://mediawiki.org/wiki/HyperSwitch/errors/not_found" || !data.extract) {
            displayBox.innerHTML = `<span class="text-red-400">Topic not found or too broad. Try a more specific term.</span>`;
        } else {
            // Inject the successful data
            displayBox.innerHTML = `<strong class="text-emerald-400 uppercase tracking-wider mb-2 block">${data.title}</strong> ${data.extract}`;
        }
    } catch (error) {
        displayBox.innerHTML = `<span class="text-red-400">Connection failed. Please check your internet.</span>`;
    }
}

// The Event Listener (Listening for every keystroke)
searchInput.addEventListener('input', (event) => {
    const searchTerm = event.target.value.trim();

    // EVERY time you press a key, we clear the previous timer
    clearTimeout(debounceTimer);

    // Set a NEW timer for 500 milliseconds. 
    debounceTimer = setTimeout(() => {
        fetchWikipediaData(searchTerm);
    }, 500); 
});