const express = require('express');
const router = express.Router();
const { queryAIGenerator, queryAIGeneratorForRecipes } = require('../services/aiGenerator');

router.get('/', async (req, res) => {
  try {
    let { selectedMovies, mood, watchTime, watchWith } = req.query;
    selectedMovies = JSON.parse(selectedMovies);
    
    const query = { selectedMovies, mood, watchTime, watchWith };
    const result = await queryAIGenerator(query);
    
    res.json({ response: result });
  } catch (error) {
    res.status(500).json({
      error: 'Search failed',
      message: error.message
    });
  }
});

router.get('/recipes', async (req, res) => {
  try {
    let { selectedRecipes, diet, timeAvailable, budget, skillLevel, cookingFor } = req.query;
    selectedRecipes = JSON.parse(selectedRecipes);
    
    const query = { selectedRecipes, diet, timeAvailable, budget, skillLevel, cookingFor };
    const result = await queryAIGeneratorForRecipes(query);
    
    res.json({ response: result });
  } catch (error) {
    console.error('AI Generation error:', error);
    res.status(500).json({
      error: 'Search failed',
      message: error.message
    });
  }
});

module.exports = router;