// server.js

// First, we bring in the tools we need
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const fs = require('fs'); // A tool to read files from our computer

// Create our Express app
const app = express();
const port = 5000; // Our server will run on this 'port'

// Use our tools
app.use(cors()); // This lets our frontend talk to our backend
app.use(express.json()); // This lets our server understand JSON

// --- DATABASE CONNECTION ---
// Paste your connection string from MongoDB Atlas here
// Make it mongoURI so it matches the rest of the code
const mongoURI = "mongodb+srv://recipesDB:jaswanthproject@jaswant.tqqh0h9.mongodb.net/recipesDB?retryWrites=true&w=majority&appName=Jaswant";


mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB connected successfully!'))
    .catch(err => console.log('MongoDB connection error:', err));

// --- DATABASE BLUEPRINT (SCHEMA) ---
// This defines the structure for our recipe data in the database [cite: 13]
const recipeSchema = new mongoose.Schema({
    cuisine: String,
    title: String,
    rating: Number, // Stored as a number
    prep_time: Number,
    cook_time: Number,
    total_time: Number,
    description: String,
    nutrients: Object, // Stored as a nested object [cite: 20]
    serves: String,
    ingredients: [String],
    instructions: [String],
});

const Recipe = mongoose.model('Recipe', recipeSchema);

// --- LOAD DATA INTO DATABASE (SEEDING) ---
// This function reads the JSON file and populates our database
const seedDatabase = async () => {
    try {
        // First, check if there's already data so we don't add it again
        const count = await Recipe.countDocuments();
        if (count === 0) {
            console.log('Database is empty. Seeding data...');

            // 1. Read the file as a raw text string
            const rawData = fs.readFileSync('../US_recipes.json', 'utf8');

            // 2. IMPORTANT FIX: Replace all occurrences of NaN with null
            //    JSON.parse() cannot handle NaN, but it can handle null.
            const cleanedData = rawData.replace(/NaN/g, 'null');

            // 3. Now, parse the cleaned string into a JavaScript object
            const recipesObject = JSON.parse(cleanedData);

            // The assignment asks us to store only specific fields.
            // This part of the code is now simplified since we already handled nulls.
            const recipesToInsert = Object.values(recipesObject);

            // Insert the recipes into the database
            await Recipe.insertMany(recipesToInsert);
            console.log('Database has been seeded successfully!');
        } else {
            console.log('Database already contains data. Skipping seed.');
        }
    } catch (err) {
        console.error('Error seeding the database:', err);
    }
};

// --- API ENDPOINTS ---

// Endpoint 1: Get All Recipes (Paginated and Sorted) [cite: 25]
app.get('/api/recipes', async (req, res) => {
    try {
        // Get page and limit from query, with default values [cite: 25]
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        // Fetch recipes from the database
        const recipes = await Recipe.find()
            .sort({ rating: -1 }) // Sort by rating, highest first [cite: 25]
            .skip(skip)
            .limit(limit);

        const total = await Recipe.countDocuments();

        // Send the response in the required format [cite: 25]
        res.json({ page, limit, total, data: recipes });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// API Endpoint 2: Search Recipes
app.get('/api/recipes/search', async (req, res) => {
    try {
        // This is where we will build our dynamic query
        const filters = {};

        // --- Handle 'title' filter (partial match, case-insensitive) ---
        if (req.query.title) {
            filters.title = { $regex: req.query.title, $options: 'i' };
        }

        // --- Handle 'cuisine' filter (exact match) ---
        if (req.query.cuisine) {
            filters.cuisine = req.query.cuisine;
        }

        // --- Handle numerical filters (rating, total_time) ---
        // This part checks for operators like >= or <=
        const numericalFilters = ['rating', 'total_time'];
        numericalFilters.forEach(field => {
            if (req.query[field]) {
                const operatorMatch = req.query[field].match(/^(>=|<=|=|>|<)/);
                let operator = operatorMatch ? operatorMatch[0] : '=';
                let value = parseFloat(req.query[field].replace(/^(>=|<=|=|>|<)/, ''));

                if (!isNaN(value)) {
                    // This creates the correct MongoDB operator ($gte, $lte, $eq)
                    const mongoOperator = operator === '>=' ? '$gte' :
                                          operator === '<=' ? '$lte' :
                                          operator === '>' ? '$gt' :
                                          operator === '<' ? '$lt' : '$eq';

                    filters[field] = { [mongoOperator]: value };
                }
            }
        });

        if (req.query.serves) {
          filters.serves = { $regex: req.query.serves, $options: 'i' };
        }

        // Find recipes in the database that match the filters
        const recipes = await Recipe.find(filters);

        // Send the response in the required format
        res.json({ data: recipes });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// --- START THE SERVER ---
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
    // Once the server starts, we run our seeding function
    seedDatabase();
});