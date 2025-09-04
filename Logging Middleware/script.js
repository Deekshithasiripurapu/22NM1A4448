// script.js

// Store shortened URLs for statistics
let shortenedURLs = [];

// Function to generate a random shortcode
function generateShortcode() {
    return Math.random().toString(36).substring(2, 8); // Random string of 6 characters
}

// Function to handle form submission
document.getElementById('urlForm').addEventListener('submit', function(event) {
    event.preventDefault();  // Prevent form submission to reload the page

    // Get the input values
    const longURL = document.getElementById('longURL').value;
    const validity = parseInt(document.getElementById('validity').value, 10) || 30;  // Default to 30 minutes
    const customShortcode = document.getElementById('customShortcode').value.trim();
    
    // Validate the long URL format
    const urlRegex = /^(ftp|http|https):\/\/[^ "]+$/;
    if (!urlRegex.test(longURL)) {
        document.getElementById('errorMessage').textContent = 'Please enter a valid URL.';
        return;
    }

    // Generate or use the custom shortcode
    const shortcode = customShortcode || generateShortcode();

    // Set expiry time
    const expiry = new Date(Date.now() + validity * 60000).toLocaleString();

    // Add to shortened URLs list (for statistics)
    const newShortenedURL = {
        longURL,
        shortenedURL: `http://short.ly/${shortcode}`,
        expiry,
        clicks: 0,
    };
    shortenedURLs.push(newShortenedURL);

    // Display the shortened URL
    document.getElementById('shortenedURL').textContent = newShortenedURL.shortenedURL;

    // Clear error message if any
    document.getElementById('errorMessage').textContent = '';

    // Update the statistics table
    updateStatisticsTable();

    // Clear the form
    document.getElementById('urlForm').reset();
});

// Function to update the statistics table
function updateStatisticsTable() {
    const tableBody = document.querySelector('#statisticsTable tbody');
    tableBody.innerHTML = '';  // Clear the existing rows

    shortenedURLs.forEach(url => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${url.longURL}</td>
            <td><a href="${url.shortenedURL}" target="_blank">${url.shortenedURL}</a></td>
            <td>${url.expiry}</td>
            <td>${url.clicks}</td>
        `;
        tableBody.appendChild(row);
    });
}

// Simulating a click on the shortened URL (to update click count)
document.getElementById('statisticsTable').addEventListener('click', function(event) {
    if (event.target && event.target.tagName === 'A') {
        // Find the shortened URL that was clicked
        const clickedURL = event.target.textContent;

        // Update the clicks count for that URL
        const url = shortenedURLs.find(u => u.shortenedURL === clickedURL);
        if (url) {
            url.clicks += 1;
            updateStatisticsTable(); // Re-render the table to reflect the new click count
        }
    }
});
