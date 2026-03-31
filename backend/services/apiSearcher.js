const axios = require('axios');

async function searchMovies(query) {
  try {
    console.log('Searching movies with query:', query);
    const response = await axios.get('http://www.omdbapi.com/', {
      params: {
        s: query,
        apikey: process.env.OMDB_API_KEY,
        type: 'movie'
      }
    });
    
    console.log('OMDb response status:', response.data.Response);
    
    if (response.data.Response === 'True') {
      const results = response.data.Search.map(movie => ({
        title: movie.Title
      }));
      console.log(`Found ${results.length} movies`);
      return results;
    }
    console.log('No movies found');
    return [];
  } catch (error) {
    console.error('OMDb search error:', error.message);
    return [];
  }
}

async function searchRecipes(query) {
  try {
    console.log('Searching recipes with query:', query);
    const response = await axios.get('https://api.spoonacular.com/food/ingredients/autocomplete', {
      params: {
        query: query,
        apiKey: process.env.SPOONACULAR_API_KEY,
        number: 10
      }
    });
    console.log(`Found ${response.data.length} recipes`);
    return response.data;
  } catch (error) {
    console.error('Spoonacular search error:', error.message);
    return [];
  }
}

module.exports = {
    searchMovies,
    searchRecipes
}