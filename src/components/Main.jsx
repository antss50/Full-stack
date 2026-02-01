import { useState } from "react";

const Main = () => {
    const [ingredients, setIngredients] = useState(["Chicken", "Oregano", "Tomatoes"]);
    const handleAddIngredient = (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const newIngredient = formData.get("ingredient");
        setIngredients([...ingredients, newIngredient]);
    }
    return (
        <main>
            <form onSubmit={handleAddIngredient} className="add-ingredient-form">
                <input 
                    className="ingredient-input"
                    type="text" 
                    placeholder="Ingredient name"
                    aria-label = "Add ingredient"
                    name="ingredient"
                />
                <button className="ingredient-submit-btn">+ Add ingredient</button>
            </form>
            <ul className="ingredients-list">
                {ingredients.map((ingredient, index) => (
                    <li key={index} className="ingredient-item">
                        {ingredient}
                    </li>
                ))}
            </ul>
        </main>
    )
}   
export default Main;