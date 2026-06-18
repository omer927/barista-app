import { useState } from "react";
import RecipeChoices from './RecipeChoices';
import drinksJson from "../drinks.json"

const BaristaForm = () => {
    const [inputs, setInputs] = useState({
        'temperature': '',
        'milk': '',
        'syrup': '',
        'blended': ''
    });

    const ingredients = {
        'temperature' : ['hot', 'lukewarm', 'cold'],
        'syrup': ['mocha', 'vanilla', 'toffee', 'maple', 'caramel', 'other', 'none'],
        'milk': ['cow', 'oat', 'goat', 'almond', 'none'],
        'blended': ['yes', 'turbo', 'no']
    }
    
    const onCheckAnswer = () => {
            
    }

    const onNewDrink = () => {

    }

    return (

        <div>
            <h2>Hi, I'd like to order a:</h2>
            <form>

            </form>

            <button className="button submit" onClick={onCheckAnswer}>Check Answer</button>
            <button className="button newdrink" onClick={onNewDrink}>New Drink</button>

            <h3>Temperature</h3>
            <div className="answer-space"> {inputs["temperature"]}</div>
            <RecipeChoices 
                handleChange={(e) => setInputs ((prevState) => ({
                    ...prevState,
                    [e.target.name]: e.target.value,
                }))}
                label="temperature"
                choices={ingredients["temperature"]}
                checked={inputs["temperature"]}
            
            
            />

            <h3>Milk</h3>
            <div className="answer-space"> {inputs["milk"]}</div>
            <RecipeChoices 
                handleChange={(e) => setInputs ((prevState) => ({
                    ...prevState,
                    [e.target.name]: e.target.value,
                }))}
                label="milk"
                choices={ingredients["milk"]}
                checked={inputs["milk"]}
            />
            
            <h3>Syrup</h3>
            <div className="answer-space"> {inputs["Syrup"]}</div>
            <RecipeChoices 
                handleChange={(e) => setInputs ((prevState) => ({
                    ...prevState,
                    [e.target.name]: e.target.value,
                }))}
                label="Syrup"
                choices={ingredients["Syrup"]}
                checked={inputs["Syrup"]}
            />

            <h3>blended</h3>
            <div className="answer-space"> {inputs["blended"]}</div>
            <RecipeChoices 
                handleChange={(e) => setInputs ((prevState) => ({
                    ...prevState,
                    [e.target.name]: e.target.value,
                }))}
                label="blended"
                choices={ingredients["blended"]}
                checked={inputs["blended"]}
            />

        </div>

        
    )
}

export default BaristaForm;
