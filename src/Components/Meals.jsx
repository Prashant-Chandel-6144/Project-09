function Meals({name, description, price, category, area, strYoutube, image}) {
    return (
        <div className="meal-card">
            
            <div className="image-container">
                {image && (
                    <img 
                        src={image} 
                        alt={name} 
                        loading="lazy"
                        className="meal-img"
                    />
                )}
            </div>

            <div className="card-content">
                <h2 className="meal-title">{name}</h2>
                
                <div className="badges">
                    <span className="badge">{category}</span>
                    <span className="badge badge-area">{area}</span>
                </div>
                
                <p className="meal-desc">
                    {description || "A delicious treat to pair with your dark chai. Follow the recipe link for step-by-step instructions."}
                </p>
                
                <a 
                    href={strYoutube} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="watch-btn"
                >
                    Watch Recipe
                </a>
            </div>
        </div>
    )
}

export default Meals;