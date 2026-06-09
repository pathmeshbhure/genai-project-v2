require("dotenv").config();

const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();

app.use(express.json());

// Serve static files from public folder
app.use(express.static("public"));

console.log("HF TOKEN LOADED:", !!process.env.HF_TOKEN);

// =========================
// Home Page
// =========================
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// =========================
// Health Check Endpoint
// =========================
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        service: "GenAI Project",
        model: "meta-llama/Llama-3.1-8B-Instruct"
    });
});

// =========================
// Chat Endpoint
// =========================
app.post("/chat", async (req, res) => {

    console.log("CHAT API HIT");

    try {

        const prompt = req.body.prompt;

        if (!prompt) {
            return res.status(400).json({
                success: false,
                error: "Prompt is required"
            });
        }

        console.log("Using model: meta-llama/Llama-3.1-8B-Instruct");
        console.log("Prompt:", prompt);

        const response = await axios.post(
            "https://router.huggingface.co/v1/chat/completions",
            {
                model: "meta-llama/Llama-3.1-8B-Instruct",
                messages: [
                    {
                        role: "user",
                        content: prompt
                    }
                ]
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.HF_TOKEN}`,
                    "Content-Type": "application/json"
                }
            }
        );

        const answer =
            response.data.choices[0].message.content;

        res.status(200).json({
            success: true,
            prompt: prompt,
            answer: answer
        });

    } catch (error) {

        console.log("========== ERROR ==========");

        if (error.response) {

            console.log(
                JSON.stringify(error.response.data, null, 2)
            );

            return res.status(error.response.status).json({
                success: false,
                error: error.response.data
            });
        }

        console.log(error.message);

        return res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// =========================
// Start Server
// =========================
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});                                      