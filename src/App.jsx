import { useEffect, useState } from "react";
import "./App.css";
import Meal from "./Components/Meals.jsx";

function App() {
  const [meals, setMeals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [num, setNum] = useState(1);

  useEffect(() => {
    setIsLoading(true);
    fetch(`https://api.freeapi.app/api/v1/public/meals?page=${num}&limit=10`)
      .then((res) => res.json())
      .then((result) => {
        setMeals(result.data.data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setIsLoading(false);
      });
  }, [num]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="header-title">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>
            <line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/>
          </svg>
          Dark Chai Kitchen
        </h1>
      </header>

      <main className="app-main">
        {isLoading ? (
          <div className="loading-container">
            <svg className="coffee-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>
              <line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/>
            </svg>
            <div className="loading-text">Brewing up something special...</div>
          </div>
        ) : (
          <>
            <div className="meals-grid">
              {meals?.map((meal, index) => (
                <Meal 
                  key={meal.idMeal || index} 
                  name={meal.strMeal}
                  description={meal.strInstructions}
                  price={meal.price}
                  category={meal.strCategory}
                  area={meal.strArea}
                  strYoutube={meal.strYoutube}
                  image={meal.strMealThumb} 
                />
              ))}
            </div>

            <div className="pagination">
              <button 
                onClick={() => setNum(prev => Math.max(1, prev - 1))}
                disabled={num === 1}
                className="page-btn"
              >
                &larr; Prev
              </button>
              
              <div className="page-num">{num}</div>
              
              <button 
                onClick={() => setNum(prev => prev + 1)}
                className="page-btn"
              >
                Next &rarr;
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;