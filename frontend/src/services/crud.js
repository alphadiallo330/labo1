import axios from 'axios';

const BASE_URL = 'http://localhost:5000/crud';

export async function showAllRecommendations(category) {
  try {
    const response = await axios.get(`${BASE_URL}/recommendations`, {
      params: { category },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching recommendations:', error);
    return { results: [] };
  }
}

export async function insertRecommendation(recommendation) {
  try {
    const response = await axios.post(`${BASE_URL}/recommendations`, recommendation);
    return response.data;
  } catch (error) {
    console.error('Error inserting recommendation:', error);
    return { results: [] };
  }
}

export async function deleteRecommendation(id) {
  try {
    const response = await axios.delete(`${BASE_URL}/recommendations`, {
      params: { id },
    });
    return response.data;
  } catch (error) {
    console.error('Error deleting recommendation:', error);
    return { results: [] };
  }
}

export async function updateMovie(id, movie) {
  try {
    const response = await axios.put(`${BASE_URL}/recommendations`, { id, ...movie });
    return response.data;
  } catch (error) {
    console.error('Error updating recommendation:', error);
    return { results: [] };
  }
}