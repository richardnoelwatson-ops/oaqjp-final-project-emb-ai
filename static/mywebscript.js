
async function RunSentimentAnalysis() {
    const textToAnalyze =
        document.getElementById("textToAnalyze").value;

    const output =
        document.getElementById("system_response");

    try {
        const response = await fetch(
            "/emotionDetector?textToAnalyze=" +
            encodeURIComponent(textToAnalyze)
        );

        if (!response.ok) {
            throw new Error("Request failed");
        }

        output.textContent = await response.text();

    } catch (error) {
        output.textContent =
            "An error occurred. Please try again.";
    }
}
