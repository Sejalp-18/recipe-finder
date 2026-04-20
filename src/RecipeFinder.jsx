import { useState } from "react";

const SUGGESTIONS = ["chicken", "chocolate", "pasta", "milk", "bread", "shrimp", "mushroom", "tofu"];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=Jost:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0F0D0A;
    --surface: #1A1712;
    --card: #201E19;
    --border: rgba(255,220,130,0.12);
    --gold: #E8B84B;
    --gold-dim: rgba(232,184,75,0.15);
    --cream: #F5EDD6;
    --muted: #7A7060;
    --red: #C0392B;
    --green: #2ECC71;
    --radius: 18px;
  }

  body { background: var(--bg); color: var(--cream); font-family: 'Jost', sans-serif; }

  .app {
    min-height: 100vh;
    background: var(--bg);
    background-image:
      radial-gradient(ellipse 60% 40% at 80% 10%, rgba(232,184,75,0.06) 0%, transparent 60%),
      radial-gradient(ellipse 40% 30% at 10% 90%, rgba(232,184,75,0.04) 0%, transparent 50%);
  }

  .hero { padding: 56px 24px 40px; text-align: center; max-width: 720px; margin: 0 auto; }
  .hero-eyebrow { font-size: 0.72rem; letter-spacing: 4px; text-transform: uppercase; color: var(--gold); opacity: 0.8; margin-bottom: 16px; }
  .hero h1 { font-family: 'Playfair Display', serif; font-size: clamp(2.2rem, 6vw, 3.6rem); line-height: 1.1; color: var(--cream); margin-bottom: 8px; }
  .hero h1 em { font-style: italic; color: var(--gold); }
  .hero-sub { font-size: 0.9rem; color: var(--muted); font-weight: 300; margin-bottom: 36px; }

  .search-box {
    display: flex; max-width: 560px; margin: 0 auto 16px;
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: 14px; overflow: hidden; transition: border-color 0.2s, box-shadow 0.2s;
  }
  .search-box:focus-within { border-color: rgba(232,184,75,0.4); box-shadow: 0 0 0 4px var(--gold-dim); }
  .search-input {
    flex: 1; padding: 16px 20px; background: transparent; border: none; outline: none;
    color: var(--cream); font-family: 'Jost', sans-serif; font-size: 1rem;
  }
  .search-input::placeholder { color: var(--muted); }
  .search-btn {
    padding: 14px 24px; background: var(--gold); color: #1A1712; border: none;
    font-family: 'Jost', sans-serif; font-size: 0.88rem; font-weight: 600;
    letter-spacing: 0.5px; cursor: pointer; transition: background 0.2s; white-space: nowrap;
  }
  .search-btn:hover:not(:disabled) { background: #F0C55A; }
  .search-btn:disabled { background: #4A3F25; color: var(--muted); cursor: not-allowed; }

  .suggestions { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; max-width: 560px; margin: 0 auto; }
  .sug-chip {
    padding: 5px 14px; border-radius: 40px; border: 1px solid var(--border);
    background: transparent; color: var(--muted); font-family: 'Jost', sans-serif;
    font-size: 0.78rem; cursor: pointer; transition: all 0.15s;
  }
  .sug-chip:hover { border-color: var(--gold); color: var(--gold); background: var(--gold-dim); }

  .toolbar {
    max-width: 1100px; margin: 0 auto; padding: 28px 24px 0;
    display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;
  }
  .toolbar-left { display: flex; align-items: center; gap: 12px; }
  .results-label { font-size: 0.82rem; color: var(--muted); }
  .results-label strong { color: var(--cream); }

  .veg-toggle {
    display: flex; align-items: center; gap: 8px; padding: 8px 16px;
    border-radius: 40px; border: 1.5px solid var(--border); background: transparent;
    color: var(--muted); font-family: 'Jost', sans-serif; font-size: 0.8rem; font-weight: 500;
    cursor: pointer; transition: all 0.2s;
  }
  .veg-toggle.on { border-color: var(--green); color: var(--green); background: rgba(46,204,113,0.08); }
  .veg-dot { width: 8px; height: 8px; border-radius: 50%; background: currentColor; }

  .fav-badge {
    display: flex; align-items: center; gap: 8px; padding: 8px 16px;
    border-radius: 40px; background: rgba(192,57,43,0.12); border: 1.5px solid rgba(192,57,43,0.25);
    font-size: 0.8rem; font-weight: 500; color: #E74C3C; cursor: pointer; transition: all 0.2s;
  }
  .fav-badge:hover { background: rgba(192,57,43,0.2); }
  .fav-badge.active { background: rgba(192,57,43,0.25); border-color: rgba(192,57,43,0.5); }
  .fav-count { background: var(--red); color: white; border-radius: 40px; padding: 1px 8px; font-size: 0.72rem; font-weight: 600; }

  .grid {
    max-width: 1100px; margin: 24px auto 60px; padding: 0 24px;
    display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px;
  }

  .card {
    background: var(--card); border-radius: var(--radius); border: 1.5px solid var(--border);
    overflow: hidden; transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s;
    animation: fadeUp 0.45s ease both;
  }
  .card:hover { transform: translateY(-6px); box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(232,184,75,0.15); border-color: rgba(232,184,75,0.25); }
  .card.is-fav { border-color: rgba(192,57,43,0.4); }
  @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }

  .card-img-wrap { position: relative; aspect-ratio: 16/10; overflow: hidden; }
  .card-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; display: block; }
  .card:hover .card-img { transform: scale(1.06); }
  .card-img-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(15,13,10,0.85) 0%, transparent 50%); }

  .card-category {
    position: absolute; top: 12px; left: 12px;
    background: var(--gold); color: #1A1712;
    font-size: 0.68rem; font-weight: 600; letter-spacing: 1px; text-transform: uppercase;
    padding: 4px 10px; border-radius: 40px;
  }
  .card-area {
    position: absolute; top: 12px; right: 52px;
    background: rgba(15,13,10,0.7); color: var(--cream);
    font-size: 0.68rem; padding: 4px 10px; border-radius: 40px;
    backdrop-filter: blur(4px); border: 1px solid var(--border);
  }
  .fav-btn {
    position: absolute; top: 8px; right: 8px;
    width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--border);
    background: rgba(15,13,10,0.7); backdrop-filter: blur(4px); cursor: pointer;
    font-size: 1rem; display: flex; align-items: center; justify-content: center; transition: all 0.2s;
  }
  .fav-btn:hover { background: rgba(192,57,43,0.3); transform: scale(1.1); }
  .fav-btn.active { background: rgba(192,57,43,0.5); border-color: rgba(192,57,43,0.6); }

  .card-body { padding: 18px 20px; }
  .card-title { font-family: 'Playfair Display', serif; font-size: 1.1rem; line-height: 1.35; color: var(--cream); margin-bottom: 14px; }

  .toggle-btn {
    width: 100%; padding: 10px 16px; background: var(--gold-dim);
    border: 1px solid rgba(232,184,75,0.2); border-radius: 10px;
    color: var(--gold); font-family: 'Jost', sans-serif; font-size: 0.82rem; font-weight: 500;
    cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 6px;
  }
  .toggle-btn:hover { background: rgba(232,184,75,0.22); }
  .toggle-btn svg { transition: transform 0.3s; }
  .toggle-btn.open svg { transform: rotate(180deg); }

  .details { overflow: hidden; max-height: 0; transition: max-height 0.4s ease, opacity 0.3s ease; opacity: 0; }
  .details.open { max-height: 600px; opacity: 1; }
  .details-inner { padding: 16px 20px 20px; border-top: 1px solid var(--border); margin-top: 14px; }

  .detail-section { margin-bottom: 14px; }
  .detail-label { font-size: 0.68rem; letter-spacing: 2px; text-transform: uppercase; color: var(--gold); opacity: 0.7; margin-bottom: 6px; }
  .ingredients-grid { display: flex; flex-wrap: wrap; gap: 6px; }
  .ing-tag { padding: 3px 10px; background: rgba(255,255,255,0.05); border: 1px solid var(--border); border-radius: 40px; font-size: 0.74rem; color: var(--cream); opacity: 0.8; }
  .instructions { font-size: 0.8rem; line-height: 1.7; color: var(--muted); display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
  .detail-links { display: flex; gap: 8px; margin-top: 12px; flex-wrap: wrap; }
  .detail-link { padding: 6px 14px; border-radius: 8px; font-size: 0.76rem; font-weight: 500; text-decoration: none; transition: all 0.2s; }
  .detail-link.yt { background: rgba(255,0,0,0.12); color: #FF6B6B; border: 1px solid rgba(255,0,0,0.2); }
  .detail-link.yt:hover { background: rgba(255,0,0,0.22); }
  .detail-link.src { background: var(--gold-dim); color: var(--gold); border: 1px solid rgba(232,184,75,0.2); }
  .detail-link.src:hover { background: rgba(232,184,75,0.22); }

  .state-wrap { max-width: 600px; margin: 70px auto; padding: 0 24px; text-align: center; }
  .spinner { width: 44px; height: 44px; border: 3px solid var(--border); border-top-color: var(--gold); border-radius: 50%; animation: spin 0.75s linear infinite; margin: 0 auto 20px; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .state-icon { font-size: 3rem; margin-bottom: 16px; }
  .state-wrap h3 { font-family: 'Playfair Display', serif; font-size: 1.4rem; margin-bottom: 8px; color: var(--cream); }
  .state-wrap p  { color: var(--muted); font-size: 0.88rem; line-height: 1.6; }
`;

function getIngredients(meal) {
  const items = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const mea = meal[`strMeasure${i}`];
    if (ing && ing.trim()) items.push(`${mea ? mea.trim() + " " : ""}${ing.trim()}`);
  }
  return items;
}

export default function RecipeFinder() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState(new Set());
  const [expanded, setExpanded] = useState(null);
  const [vegOnly, setVegOnly] = useState(false);
  const [showFavsOnly, setShowFavsOnly] = useState(false);

  // Takes the term to search directly — no stale closure issue
  async function doSearch(term) {
    const q = term.trim();
    if (!q) return;
    setLoading(true);
    setSearched(true);
    setExpanded(null);
    setError("");
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(q)}`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setRecipes(data.meals || []);
    } catch (err) {
      setError("Could not fetch recipes. Check your connection and try again.");
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }

  const toggleFav = (id) => {
    setFavorites(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const displayed = recipes
    .filter(r => !vegOnly || (r.strCategory + " " + (r.strTags || "")).toLowerCase().includes("vegetarian"))
    .filter(r => !showFavsOnly || favorites.has(r.idMeal));

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="hero">
          <p className="hero-eyebrow">✦ Culinary Discovery</p>
          <h1>Find recipes for <em>anything</em></h1>
          <p className="hero-sub">Type an ingredient and discover dishes from around the world</p>

          <div className="search-box">
            <input
              className="search-input"
              placeholder="e.g. chicken, pasta, chocolate...."
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === "Enter" && doSearch(query)}
            />
            <button
              className="search-btn"
              onClick={() => doSearch(query)}
              disabled={loading || !query.trim()}
            >
              {loading ? "Searching…" : "Search →"}
            </button>
          </div>

          <div className="suggestions">
            {SUGGESTIONS.map(s => (
              <button
                key={s}
                className="sug-chip"
                onClick={() => { setQuery(s); doSearch(s); }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* TOOLBAR */}
        {searched && !loading && (
          <div className="toolbar">
            <div className="toolbar-left">
              <span className="results-label">
                <strong>{displayed.length}</strong> recipe{displayed.length !== 1 ? "s" : ""} found
              </span>
              <button
                className={`veg-toggle${vegOnly ? " on" : ""}`}
                onClick={() => setVegOnly(v => !v)}
              >
                <span className="veg-dot" /> Vegetarian only
              </button>
            </div>
            <button
              className={`fav-badge${showFavsOnly ? " active" : ""}`}
              onClick={() => setShowFavsOnly(f => !f)}
            >
              ❤️ Favorites
              {favorites.size > 0 && <span className="fav-count">{favorites.size}</span>}
            </button>
          </div>
        )}

        {/* CONTENT */}
        {loading ? (
          <div className="state-wrap">
            <div className="spinner" />
            <h3>Searching recipes…</h3>
            <p>Finding the best dishes for you</p>
          </div>
        ) : error ? (
          <div className="state-wrap">
            <div className="state-icon">⚠️</div>
            <h3>Something went wrong</h3>
            <p>{error}</p>
          </div>
        ) : !searched ? (
          <div className="state-wrap">
            <div className="state-icon">🍲</div>
            <h3>What's in your kitchen?</h3>
            <p>Search any ingredient above — chicken, garlic, lemon — and discover recipes from every corner of the world.</p>
          </div>
        ) : displayed.length === 0 ? (
          <div className="state-wrap">
            <div className="state-icon">🥄</div>
            <h3>No recipes found</h3>
            <p>Try a different ingredient, or turn off the vegetarian filter.</p>
          </div>
        ) : (
          <div className="grid">
            {displayed.map((meal, i) => {
              const isFav = favorites.has(meal.idMeal);
              const isOpen = expanded === meal.idMeal;
              const ingredients = getIngredients(meal);
              return (
                <div
                  className={`card${isFav ? " is-fav" : ""}`}
                  key={meal.idMeal}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="card-img-wrap">
                    <img
                      className="card-img"
                      src={meal.strMealThumb}
                      alt={meal.strMeal}
                      loading="lazy"
                    />
                    <div className="card-img-overlay" />
                    {meal.strCategory && <span className="card-category">{meal.strCategory}</span>}
                    {meal.strArea && <span className="card-area">📍 {meal.strArea}</span>}
                    <button
                      className={`fav-btn${isFav ? " active" : ""}`}
                      onClick={() => toggleFav(meal.idMeal)}
                    >
                      {isFav ? "❤️" : "🤍"}
                    </button>
                  </div>

                  <div className="card-body">
                    <div className="card-title">{meal.strMeal}</div>
                    <button
                      className={`toggle-btn${isOpen ? " open" : ""}`}
                      onClick={() => setExpanded(prev => prev === meal.idMeal ? null : meal.idMeal)}
                    >
                      {isOpen ? "Hide Details" : "Show Details"}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>

                    <div className={`details${isOpen ? " open" : ""}`}>
                      <div className="details-inner">
                        <div className="detail-section">
                          <div className="detail-label">Ingredients</div>
                          <div className="ingredients-grid">
                            {ingredients.map((ing, j) => (
                              <span className="ing-tag" key={j}>{ing}</span>
                            ))}
                          </div>
                        </div>
                        {meal.strInstructions && (
                          <div className="detail-section">
                            <div className="detail-label">Instructions</div>
                            <p className="instructions">{meal.strInstructions}</p>
                          </div>
                        )}
                        <div className="detail-links">
                          {meal.strYoutube && (
                            <a className="detail-link yt" href={meal.strYoutube} target="_blank" rel="noreferrer">
                              ▶ Watch on YouTube
                            </a>
                          )}
                          {meal.strSource && (
                            <a className="detail-link src" href={meal.strSource} target="_blank" rel="noreferrer">
                              Full Recipe →
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}