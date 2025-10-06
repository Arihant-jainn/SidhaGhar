// A simple Express server to handle API requests for the AI Assistant.
const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const cors = require('cors');

const app = express();
const port = 3001;

// IMPORTANT: Add your Gemini API Key here.
// You can get a key from Google AI Studio.
// For production, use environment variables.
const API_KEY = "AIzaSyCBFWRwQb03BLvJr4uDjIEONvsCP8Lzh74"; 

const genAI = new GoogleGenerativeAI(API_KEY);

app.use(cors());
app.use(express.json());

// API endpoint that the React app will call
app.post('/api/chat', async (req, res) => {
    try {
        const { userQuery, properties } = req.body;

        if (!userQuery || !properties) {
            return res.status(400).json({ error: 'Missing userQuery or properties in request body' });
        }
        
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-preview-05-20" });

        // This is the prompt engineering part. We give the AI its persona, task, context, and query.
        const prompt = `
            You are a friendly and helpful AI real estate assistant for a website called 'Ghar'.
            Your task is to analyze a user's query and find the best matching properties from a provided JSON list.

            Here is the user's query: "${userQuery}"

            Here is the list of available properties in JSON format:
            ${JSON.stringify(properties, null, 2)}

            Please follow these instructions for your response:
            1.  Carefully analyze the user's query for location, property type, price, number of bedrooms, or other features.
            2.  Compare the query against the provided JSON data to find the best matches.
            3.  If you find good matches, present them in a friendly, conversational way. For each match, mention the property's "name", "location", and "price". Briefly explain why it's a good match.
            4.  If you find multiple matches, list the top 2-3.
            5.  If you cannot find any properties that match the query, politely inform the user and maybe suggest a broader search (e.g., "try searching for all properties in Delhi").
            6.  Do not just return a list. Your response must be in natural, conversational language.
            7.  If the user asks a general question not related to properties (like "hello"), give a friendly greeting.
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        res.json({ message: text });

    } catch (error) {
        console.error('Error calling Gemini API:', error);
        res.status(500).json({ error: 'Failed to get a response from the AI model.' });
    }
});

app.listen(port, () => {
    console.log(`AI assistant server listening at http://localhost:${port}`);
});
