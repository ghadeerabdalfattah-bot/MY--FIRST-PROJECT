const quotes = [
    "Believe in your own journey.",
    "Small steps create big changes.",
    "You deserve beautiful things.",
    "Every day is a new beginning.",
    "Dream big and stay focused.",
    "Your future starts today."
];

function newQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").textContent =
        quotes[randomIndex];
}
