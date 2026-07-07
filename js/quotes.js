export function initQuotes() {
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');
    const newQuoteBtn = document.getElementById('new-quote-btn');

    // 'async' tells JS this function takes time (fetching from the internet)
    async function fetchQuote() {
        // 1. Loading State (So the user doesn't stare at a frozen screen)
        quoteText.textContent = "Fetching wisdom...";
        quoteAuthor.textContent = "";
        newQuoteBtn.disabled = true; // Prevent spam-clicking

        try {
            // 2. The Fetch call: Go to the server and 'await' the response
            const response = await fetch('https://dummyjson.com/quotes/random');
            
            // 3. Convert the server's response into a JS Object
            const data = await response.json();
            
            // 4. Update the DOM with the real data
            quoteText.textContent = `"${data.quote}"`;
            quoteAuthor.textContent = `- ${data.author}`;
            
        } catch (error) {
            // 5. Error Handling: If the internet drops or the API crashes
            quoteText.textContent = "Oops! Couldn't fetch a quote right now.";
            quoteAuthor.textContent = "- Please try again later.";
        } finally {
            // 6. Turn the button back on regardless of success or failure
            newQuoteBtn.disabled = false;
        }
    }
    newQuoteBtn.addEventListener('click', fetchQuote);
    // Automatically fetch one quote the moment the app loads!
    fetchQuote();
}