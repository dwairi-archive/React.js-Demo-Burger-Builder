import React from 'react';
import Control from './Control/Control';
import classes from './BuildControls.css';

const controls = [
    {label: 'Meat', type: 'meat'},
    {label: 'Cheese', type: 'cheese'},
    {label: 'Bacon', type: 'bacon'},
    {label: 'Salad', type: 'salad'}
];

const buildControls = (props) => (
    <div className={classes.BuildControls}>
        <p>Current Price: <strong>${props.price.toFixed(2)}</strong></p>
        {controls.map(ctrl => <Control 
                                key={ctrl.label} 
                                label={ctrl.label} 
                                type={ctrl.type} 
                                addIngredient={() => props.addIngredient(ctrl.type)}
                                removeIngredient={() => props.removeIngredient(ctrl.type)}
                                disabled={props.disabled[ctrl.type]}
                                />)}
        <button className={classes.OrderButton} 
                disabled={!props.isPurchasable}
                onClick={props.showOrder}
                >ORDER NOW</button>
    </div>
);

export default buildControls;