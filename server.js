require("dotenv").config();

const express = require("express");
const axios = require("axios");

const app = express();

app.use(express.json());

console.log("TOKEN =", process.env.HF_TOKEN);

app.get("/", (req, res) => {
    res.send("Welcome to GenAI Project");
});

app.post("/chat", async (req, res) => {
    console.log("CHAT API HIT");
    try {
        const prompt = req.body.prompt;

        console.log("Using model: openai/gpt-oss-20b");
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

        res.json(response.data);

    } catch (error) {
    console.log("FULL ERROR");

    if (error.response) {
        console.log("STATUS:", error.response.status);
        console.log("DATA:", JSON.stringify(error.response.data, null, 2));

        return res.status(error.response.status).json(error.response.data);
    }

    console.log(error.message);

    return res.status(500).json({
        error: error.message
    });
}
});

app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});