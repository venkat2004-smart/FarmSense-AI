


const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

app.get("/api/status", (req, res) => {
    res.json({
        success: true,
        message: "FarmSense AI Backend is running!"
    });
});

app.post("/api/ask", async (req, res) => {
    try {
        const { question } = req.body;

        if (!question || !question.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter your farming question."
            });
        }

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return res.status(503).json({
                success: false,
                message: "Gemini API key is missing."
            });
        }

        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": apiKey
                },
                body: JSON.stringify({
                    system_instruction: {
                        parts: [{
                            text: "You are FarmSense AI, a helpful agricultural assistant. Answer in the same language as the farmer, including Telugu. Give safe practical advice about crops, soil, irrigation and plant diseases. Never invent diagnoses or recommend pesticides without reliable identification."
                        }]
                    },
                    contents: [{
                        parts: [{
                            text: question
                        }]
                    }]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("Gemini API Error:", data);
            return res.status(502).json({
                success: false,
                message: data.error?.message || "Gemini API failed."
            });
        }

        const answer = data.candidates?.[0]?.content?.parts
            ?.map(part => part.text || "")
            .join("\n");

        if (!answer) {
            return res.status(502).json({
                success: false,
                message: "Gemini returned no answer."
            });
        }

        res.json({
            success: true,
            answer: answer
        });

    } catch (error) {
        console.error("Server Error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`FarmSense AI server running at http://localhost:${PORT}`);
});
