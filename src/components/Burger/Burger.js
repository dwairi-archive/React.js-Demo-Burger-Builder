import React from 'react';
import classes from './Burger.css';
import BurgerIngredient from './BurgerIngredient/BurgerIngredient';

const burger = (props) => {

    const keys = Object.keys(props.ingredients);
    const finalIngredients = [];
    

    for (let key of keys) {
        for(let i =0; i<props.ingredients[key]; i++){
            finalIngredients.push(<BurgerIngredient type={key} key={key+i}/>);
        }
    }

    if (finalIngredients.length === 0){
        finalIngredients.push(<p key="empty">Add Some Ingredients!</p>);
    }

    return(
        <div className={classes.Burger}>
            <BurgerIngredient type="bread-top"/>
            {finalIngredients}
            <BurgerIngredient type="bread-bottom"/>
        </div>
    );
}

export default burger;