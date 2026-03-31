const axios = require('axios');

async function queryAIGenerator(query) {
  try {
    const { selectedMovies, mood, watchTime, watchWith } = query;
    
    const prompt = `Based on these selected movies: ${selectedMovies.join(', ')}, 
    mood: ${mood}, time available: ${watchTime} minutes, watching with: ${watchWith}.
    Please suggest ONE movie recommendation with an explanation.`;
    
    const response = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
      model: 'openai/gpt-4o-mini',
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    }, {
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });
    
    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('AI Generator error:', error.message);
    return "Désolé, je n'ai pas pu générer une suggestion pour le moment.";
  }
}

async function queryAIGeneratorForRecipes(query) {
  try {
    const { selectedRecipes, diet, timeAvailable, budget, skillLevel, cookingFor } = query;
    
    const prompt = `Based on these selected recipes/ingredients: ${selectedRecipes.join(', ')}, 
    diet: ${diet}, time available: ${timeAvailable} minutes, budget: ${budget}, 
    skill level: ${skillLevel}, cooking for: ${cookingFor} people.
    Please suggest ONE recipe recommendation with an explanation.`;
    
    const response = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
      model: 'openai/gpt-4o-mini',
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    }, {
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });
    
    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('AI Generator error:', error.message);
    return "Désolé, je n'ai pas pu générer une suggestion pour le moment.";
  }
}

module.exports = {
    queryAIGenerator,
    queryAIGeneratorForRecipes
}