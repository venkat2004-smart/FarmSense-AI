


function openPage(page) {
    const home = document.getElementById("homePage");
    const toolPage = document.getElementById("toolPage");
    const content = document.getElementById("pageContent");

    home.hidden = true;
    toolPage.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (page === "crop") {
        content.innerHTML = `
            <h2 class="page-title">🌾 Crop Recommendation</h2>
            <p class="page-description">Select your farming conditions to see general crop suggestions.</p>

            <div class="form-group">
                <label>Soil Type</label>
                <select id="soilType">
                    <option value="">Select Soil Type</option>
                    <option value="black">Black Soil</option>
                    <option value="red">Red Soil</option>
                    <option value="sandy">Sandy Soil</option>
                    <option value="loamy">Loamy Soil</option>
                </select>
            </div>

            <div class="form-group">
                <label>Season</label>
                <select id="season">
                    <option value="">Select Season</option>
                    <option value="kharif">Kharif (Monsoon)</option>
                    <option value="rabi">Rabi (Winter)</option>
                    <option value="summer">Summer</option>
                </select>
            </div>

            <div class="form-group">
                <label>Water Availability</label>
                <select id="water">
                    <option value="">Select Water Availability</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                </select>
            </div>

            <button onclick="recommendCrop()">Get Recommendation</button>
            <div id="cropResult"></div>
        `;
    }

    else if (page === "soil") {
        content.innerHTML = `
            <h2 class="page-title">🌱 Soil Health Guide</h2>
            <p class="page-description">Learn how to maintain healthy agricultural soil.</p>

            <div class="form-group">
                <label>Select Soil Type</label>
                <select id="soilGuideType">
                    <option value="black">Black Soil</option>
                    <option value="red">Red Soil</option>
                    <option value="sandy">Sandy Soil</option>
                    <option value="loamy">Loamy Soil</option>
                </select>
            </div>

            <button onclick="checkSoil()">Check Soil Guide</button>
            <div id="soilResult"></div>
        `;
    }

    else if (page === "disease") {
        content.innerHTML = `
            <h2 class="page-title">🦠 Plant Disease Help</h2>
            <p class="page-description">Select the symptom you observe on your plant.</p>

            <div class="form-group">
                <label>Plant Symptoms</label>
                <select id="symptom">
                    <option value="yellow">Yellow Leaves</option>
                    <option value="spots">Brown or Black Spots</option>
                    <option value="wilting">Plant Wilting</option>
                    <option value="curling">Leaf Curling</option>
                    <option value="white">White Powder on Leaves</option>
                </select>
            </div>

            <button onclick="checkDisease()">Check Symptoms</button>
            <div id="diseaseResult"></div>
        `;
    }

    else if (page === "assistant") {
        content.innerHTML = `
            <h2 class="page-title">🤖 FarmSense AI Assistant</h2>
            <p class="page-description">Ask your farming questions in English or Telugu.</p>

            <div class="form-group">
                <label>Your Question</label>
                <textarea id="farmerQuestion" placeholder="Example: How can I improve soil health?"></textarea>
            </div>

            <button onclick="answerQuestion()">Submit Question</button>
            <div id="assistantResult"></div>
        `;
    }
}

function goHome() {
    document.getElementById("toolPage").hidden = true;
    document.getElementById("homePage").hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function recommendCrop() {
    const soil = document.getElementById("soilType").value;
    const season = document.getElementById("season").value;
    const water = document.getElementById("water").value;
    const output = document.getElementById("cropResult");

    if (!soil || !season || !water) {
        output.innerHTML = `<div class="result-box">Please select all three options.</div>`;
        return;
    }

    let crops = [];

    if (water === "high") {
        crops = ["Rice (where suitable)", "Maize", "Vegetables"];
    } else if (water === "medium") {
        crops = ["Groundnut", "Maize", "Pulses"];
    } else {
        crops = ["Millets", "Pearl Millet", "Pulses"];
    }

    if (soil === "black") {
        crops.push("Cotton (where season and local conditions permit)");
    } else if (soil === "red") {
        crops.push("Groundnut (where suitable)");
    } else if (soil === "sandy") {
        crops.push("Pearl Millet");
    } else {
        crops.push("Suitable seasonal vegetables");
    }

    const seasonName = {
        kharif: "Kharif",
        rabi: "Rabi",
        summer: "Summer"
    };

    output.innerHTML = `
        <div class="result-box">
            <h3>🌾 Suggested Crops</h3>
            <p>Based on your selected conditions:</p>
            <ul>${crops.map(crop => `<li>${crop}</li>`).join("")}</ul>
            <p><strong>Season:</strong> ${seasonName[season]}</p>
            <p><strong>Soil:</strong> ${soil}</p>
            <p><strong>Water:</strong> ${water}</p>
            <p>These are preliminary suggestions only. Check local climate, soil test, crop variety and agricultural expert advice before planting.</p>
        </div>
    `;
}

function checkSoil() {
    const soil = document.getElementById("soilGuideType").value;
    const output = document.getElementById("soilResult");

    const guides = {
        black: "Black soil can retain moisture. Check drainage and avoid waterlogging. Use soil-test results to guide fertilizer application.",
        red: "Red soil may need organic matter improvement. Test soil nutrients and pH before selecting fertilizers.",
        sandy: "Sandy soil drains quickly. Add suitable organic matter and manage irrigation carefully.",
        loamy: "Loamy soil often supports good drainage and water retention. Maintain organic matter and avoid excessive fertilizer."
    };

    output.innerHTML = `
        <div class="result-box">
            <h3>🌱 Soil Health Advice</h3>
            <p>${guides[soil]}</p>
            <p>For accurate fertilizer recommendations, get a soil test from an agricultural laboratory.</p>
        </div>
    `;
}

function checkDisease() {
    const symptom = document.getElementById("symptom").value;
    const output = document.getElementById("diseaseResult");

    const advice = {
        yellow: "Yellow leaves can be caused by nutrient deficiency, excess water, poor drainage or disease. Check older and younger leaves and soil moisture.",
        spots: "Brown or black spots can have fungal, bacterial or other causes. Avoid wetting leaves unnecessarily and inspect whether spots are spreading.",
        wilting: "Wilting may be related to water stress, root damage or disease. Check soil moisture and roots before taking action.",
        curling: "Leaf curling may be caused by insects, viruses, heat or herbicide injury. Inspect both sides of leaves for pests.",
        white: "White powder may indicate powdery mildew. Improve airflow and avoid overcrowding. Confirm the diagnosis before treatment."
    };

    output.innerHTML = `
        <div class="result-box">
            <h3>🦠 Symptom Guidance</h3>
            <p>${advice[symptom]}</p>
            <p>Take a clear photo of the plant and consult a local agricultural expert or KVK for diagnosis and treatment. Do not apply pesticides based only on this symptom checker.</p>
        </div>
    `;
}

// FarmSense AI Assistant - Backend API Connection
async function answerQuestion() {
    const questionInput = document.getElementById("farmerQuestion");
    const output = document.getElementById("assistantResult");

    const question = questionInput.value.trim();

    if (!question) {
        output.textContent = "Please enter your farming question.";
        return;
    }

    output.textContent = "🤖 FarmSense AI is processing your question...";

    try {
        const response = await fetch("/api/ask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ question: question })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to get an answer.");
        }

        output.textContent = data.answer || data.message || "No answer received.";

    } catch (error) {
        output.textContent =
            "Unable to connect to FarmSense AI. Please check the backend server.";
        console.error("FarmSense AI Error:", error);
    }
}

function escapeHTML(value) {
    const element = document.createElement("div");
    element.textContent = value;
    return element.innerHTML;
}

// Weather Information
async function getWeather() {
    const location = document.getElementById("location");
    const weather = document.getElementById("weather");

    location.textContent = "Detecting location...";
    weather.textContent = "Please wait...";

    if (!navigator.geolocation) {
        location.textContent = "Location unavailable";
        weather.textContent = "Your browser does not support location.";
        return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
        try {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            const response = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m`
            );

            if (!response.ok) {
                throw new Error("Weather unavailable");
            }

            const data = await response.json();
            const current = data.current;

            location.textContent = "Your Current Location";
            weather.innerHTML = `
                🌡️ Temperature: ${current.temperature_2m}°C<br>
                💧 Humidity: ${current.relative_humidity_2m}%<br>
                🌬️ Wind: ${current.wind_speed_10m} km/h<br>
                Feels like: ${current.apparent_temperature}°C
            `;

        } catch (error) {
            location.textContent = "Weather unavailable";
            weather.textContent = "Please try again later.";
        }

    }, () => {
        location.textContent = "Location permission denied";
        weather.textContent = "Allow location access and try again.";
    });
}
