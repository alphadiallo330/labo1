import { useEffect, useState } from 'react';
import './Accueil.css';
import { searchMovie, searchRecipe, generateAIResponse, generateAIResponseForRecipes } from '../services/api.js';
import { showAllRecommendations, insertRecommendation, deleteRecommendation } from '../services/crud.js';

const Accueil = () => {
    const [category, setCategory] = useState("movies");

    // Movie state
    const [movie, setMovie] = useState("");
    const [selectedMovies, setSelectedMovies] = useState([]);
    const [suggestedMovies, setSuggestedMovies] = useState([]);
    const [savedFilms, setSavedFilms] = useState([]);
    const [mood, setMood] = useState("");
    const [watchTime, setWatchTime] = useState("");
    const [watchWith, setWatchWith] = useState("");

    // Recipe state
    const [recipe, setRecipe] = useState("");
    const [selectedRecipes, setSelectedRecipes] = useState([]);
    const [suggestedRecipes, setSuggestedRecipes] = useState([]);
    const [savedRecipes, setSavedRecipes] = useState([]);
    const [diet, setDiet] = useState("");
    const [timeAvailable, setTimeAvailable] = useState("");
    const [budget, setBudget] = useState("");
    const [skillLevel, setSkillLevel] = useState("");
    const [cookingFor, setCookingFor] = useState("");

    const [aiResponse, setAiResponse] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);

    useEffect(() => {
        const fetchRecommendations = async () => {
            const recommendations = await showAllRecommendations(category);
            if (category === "movies") {
                setSavedFilms(recommendations?.results || []);
            } else {
                setSavedRecipes(recommendations?.results || []);
            }
        }
        fetchRecommendations();
    }, [category])

    const chercher = async () => {
        try {
            if (category === "movies") {
                const data = await searchMovie(movie);
                setSuggestedMovies(data?.results || []);
                setSelectedMovies([]);
            } else {
                const data = await searchRecipe(recipe);
                setSuggestedRecipes(data?.results || []);
                setSelectedRecipes([]);
            }
        } catch (error) {
            console.error('Search error:', error);
        }
    }

    const genererReponse = async () => {
        setIsGenerating(true);
        try {
            let response;
            if (category === "movies") {
                if (selectedMovies.length === 0 || !mood || !watchTime || !watchWith) return;
                const data = await generateAIResponse({ 
                    selectedMovies, 
                    mood, 
                    watchTime, 
                    watchWith 
                });
                response = data?.response;
                setAiResponse(response);
            } else {
                if (selectedRecipes.length === 0 || !diet || !timeAvailable || !budget || !skillLevel || !cookingFor) return;
                const data = await generateAIResponseForRecipes({ 
                    selectedRecipes, 
                    diet, 
                    timeAvailable, 
                    budget, 
                    skillLevel, 
                    cookingFor 
                });
                response = data?.response;
                setAiResponse(response);
            }
        } catch (error) {
            console.error('Generation error:', error);
            setAiResponse('Erreur lors de la génération');
        } finally {
            setIsGenerating(false);
        }
    }

    const handleSelect = (title, checked) => {
        if (category === "movies") {
            if (checked) {
                setSelectedMovies([...selectedMovies, title]);
            } else {
                setSelectedMovies(selectedMovies.filter(t => t !== title));
            }
        } else {
            if (checked) {
                setSelectedRecipes([...selectedRecipes, title]);
            } else {
                setSelectedRecipes(selectedRecipes.filter(t => t !== title));
            }
        }
    };

    const sauvegarderRecommendation = async () => {
        try {
            if (category === "movies" && aiResponse) {
                await insertRecommendation({
                    category: 'movies',
                    title: movie || 'Film recherché',
                    mood: mood,
                    watchTime: watchTime,
                    watchWith: watchWith,
                    aiSuggestion: aiResponse,
                    query: movie
                });
                const recommendations = await showAllRecommendations('movies');
                setSavedFilms(recommendations?.results || []);
                setAiResponse('');
                setSuggestedMovies([]);
                setSelectedMovies([]);
                setMood('');
                setWatchTime('');
                setWatchWith('');
                setMovie('');
            } else if (category === "recipes" && aiResponse) {
                await insertRecommendation({
                    category: 'recipes',
                    title: recipe || 'Recette recherchée',
                    diet: diet,
                    timeAvailable: timeAvailable,
                    budget: budget,
                    skillLevel: skillLevel,
                    cookingFor: cookingFor,
                    aiSuggestion: aiResponse,
                    query: recipe
                });
                const recommendations = await showAllRecommendations('recipes');
                setSavedRecipes(recommendations?.results || []);
                setAiResponse('');
                setSuggestedRecipes([]);
                setSelectedRecipes([]);
                setDiet('');
                setTimeAvailable('');
                setBudget('');
                setSkillLevel('');
                setCookingFor('');
                setRecipe('');
            }
        } catch (error) {
            console.error('Save error:', error);
        }
    }

    const deleteRecommendationHandler = async (id) => {
        try {
            await deleteRecommendation(id);
            if (category === "movies") {
                const recommendations = await showAllRecommendations('movies');
                setSavedFilms(recommendations?.results || []);
            } else {
                const recommendations = await showAllRecommendations('recipes');
                setSavedRecipes(recommendations?.results || []);
            }
        } catch (error) {
            console.error('Delete error:', error);
        }
    }

    return (
        <div className="accueil-container">
            <header className="accueil-header">
                <h1>{category === "movies" ? "🎬 Movie Recommender" : "🍳 Recipe Finder"}</h1>
                <p>{category === "movies" ? "Trouvez le film parfait pour votre soirée" : "Trouvez la recette idéale pour votre repas"}</p>
            </header>

            <div className="main-grid">
                <div className="left-column">
                    <section className="search-section panel">
                        <h2>Recherche & Préférences</h2>
                        <div className="panel-content">
                            <div className="category-toggle">
                                <button
                                    className={`toggle-btn ${category === "movies" ? "active" : ""}`}
                                    onClick={() => setCategory("movies")}
                                >
                                    🎬 Films
                                </button>
                                <button
                                    className={`toggle-btn ${category === "recipes" ? "active" : ""}`}
                                    onClick={() => setCategory("recipes")}
                                >
                                    🍳 Recettes
                                </button>
                            </div>

                            {category === "movies" ? (
                                <div className="input-grid">
                                    <div className="input-group">
                                        <label>Titre du film</label>
                                        <input type="text" placeholder="Ex: Inception" value={movie} onChange={(e) => setMovie(e.target.value)} />
                                    </div>
                                    <div className="input-group">
                                        <label>Humeur</label>
                                        <input type="text" placeholder="Ex: Joyeux, Nostalgique..." value={mood} onChange={(e) => setMood(e.target.value)} />
                                    </div>
                                    <div className="input-group">
                                        <label>Durée de visionnage</label>
                                        <input type="text" placeholder="Ex: 2 heures" value={watchTime} onChange={(e) => setWatchTime(e.target.value)} />
                                    </div>
                                    <div className="input-group">
                                        <label>Avec qui</label>
                                        <input type="text" placeholder="Ex: En famille, Entre amis..." value={watchWith} onChange={(e) => setWatchWith(e.target.value)} />
                                    </div>
                                </div>
                            ) : (
                                <div className="input-grid">
                                    <div className="input-group">
                                        <label>Nom de la recette</label>
                                        <input type="text" placeholder="Ex: Lasagne, Sushi..." value={recipe} onChange={(e) => setRecipe(e.target.value)} />
                                    </div>
                                    <div className="input-group">
                                        <label>Régime alimentaire</label>
                                        <input type="text" placeholder="Ex: Végétarien, Sans gluten..." value={diet} onChange={(e) => setDiet(e.target.value)} />
                                    </div>
                                    <div className="input-group">
                                        <label>Temps disponible</label>
                                        <input type="text" placeholder="Ex: 30 minutes, 1 heure..." value={timeAvailable} onChange={(e) => setTimeAvailable(e.target.value)} />
                                    </div>
                                    <div className="input-group">
                                        <label>Budget</label>
                                        <input type="text" placeholder="Ex: Économique, Moyen..." value={budget} onChange={(e) => setBudget(e.target.value)} />
                                    </div>
                                    <div className="input-group">
                                        <label>Niveau de compétence</label>
                                        <input type="text" placeholder="Ex: Débutant, Intermédiaire..." value={skillLevel} onChange={(e) => setSkillLevel(e.target.value)} />
                                    </div>
                                    <div className="input-group">
                                        <label>Cuisiner pour</label>
                                        <input type="text" placeholder="Ex: 2 personnes, En famille..." value={cookingFor} onChange={(e) => setCookingFor(e.target.value)} />
                                    </div>
                                </div>
                            )}

                            <div className="button-row">
                                <button className="btn btn-search" onClick={chercher}>🔍 Chercher</button>
                                <button className="btn btn-generate" onClick={genererReponse} disabled={isGenerating}>{isGenerating ? '⏳ Génération...' : '🤖 Générer'}</button>
                            </div>
                        </div>
                    </section>

                    <section className="results-section panel">
                        <h2>{category === "movies" ? "Résultats de recherche" : "Recettes trouvées"}</h2>
                        <div className="panel-content">
                            {category === "movies" && (
                                suggestedMovies.length > 0 ? (
                                    <ul className="movie-list">
                                        {suggestedMovies.map((item, index) => (
                                            <li key={index} className={`movie-item ${selectedMovies.includes(item.title) ? 'selected' : ''}`}>
                                                <input
                                                    type="checkbox"
                                                    id={`movie-${index}`}
                                                    checked={selectedMovies.includes(item.title)}
                                                    onChange={(e) => handleSelect(item.title, e.target.checked)}
                                                />
                                                <span className="movie-title">{item.title}</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="no-results">Aucun résultat — cherchez un film ci-dessus</p>
                                )
                            )}
                            {category === "recipes" && (
                                suggestedRecipes.length > 0 ? (
                                    <ul className="movie-list">
                                        {suggestedRecipes.map((item, index) => (
                                            <li key={index} className={`movie-item ${selectedRecipes.includes(item.name) ? 'selected' : ''}`}>
                                                <input
                                                    type="checkbox"
                                                    id={`recipe-${index}`}
                                                    checked={selectedRecipes.includes(item.name)}
                                                    onChange={(e) => handleSelect(item.name, e.target.checked)}
                                                />
                                                <span className="movie-title">{item.name}</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="no-results">Aucun résultat — cherchez une recette ci-dessus</p>
                                )
                            )}
                        </div>
                    </section>
                </div>

                <div className="right-column">
                    <section className="ai-section panel">
                        <h2>AI Suggestions</h2>
                        <div className="panel-content">
                            {isGenerating ? (
                                <div className="loader-container">
                                    <div className="loader-spinner"></div>
                                    <p className="loader-text">Génération en cours...</p>
                                </div>
                            ) : aiResponse.length > 0 ? (
                                <div className="ai-response">{aiResponse}</div>
                            ) : (
                                <p className="ai-empty">Les suggestions IA apparaîtront ici</p>
                            )}
                        </div>
                        {aiResponse.length > 0 && (
                            <div className="panel-footer">
                                <button onClick={sauvegarderRecommendation} className="btn btn-save">💾 Sauvegarder</button>
                            </div>
                        )}
                    </section>

                    <section className="extra-section panel">
                        <h2>Historique</h2>
                        <div className="panel-content">
                            {category === "movies" && savedFilms.length > 0 ? (
                                savedFilms.map((film, index) => (
                                    <div key={index} className="history-card">
                                        <div className="history-header">
                                            <h3 className="history-title">{film.title}</h3>
                                            <button className="btn-delete" onClick={() => deleteRecommendationHandler(film._id)}>🗑️</button>
                                        </div>
                                        <div className="history-details">
                                            <span>🎭 {film.mood}</span>
                                            <span>⏱️ {film.watchTime}</span>
                                            <span>👥 {film.watchWith}</span>
                                        </div>
                                        <p className="history-suggestion">{film.aiSuggestion}</p>
                                    </div>
                                ))
                            ) : category === "recipes" && savedRecipes.length > 0 ? (
                                savedRecipes.map((recipe, index) => (
                                    <div key={index} className="history-card">
                                        <div className="history-header">
                                            <h3 className="history-title">{recipe.title}</h3>
                                            <button className="btn-delete" onClick={() => deleteRecommendationHandler(recipe._id)}>🗑️</button>
                                        </div>
                                        <div className="history-details">
                                            <span>🥗 {recipe.diet}</span>
                                            <span>⏱️ {recipe.timeAvailable}</span>
                                            <span>💰 {recipe.budget}</span>
                                            <span>📊 {recipe.skillLevel}</span>
                                            <span>👥 {recipe.cookingFor}</span>
                                        </div>
                                        <p className="history-suggestion">{recipe.aiSuggestion}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="ai-empty">Rien pour l'instant</p>
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}

export default Accueil;