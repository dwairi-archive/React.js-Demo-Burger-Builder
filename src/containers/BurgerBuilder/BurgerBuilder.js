import React, { Component } from 'react';
import Aux from '../../hoc/Aux'
import Burger from '../../components/Burger/Burger'
import BuildControls from '../../components/Burger/BuildControls/BuildControls';
import Modal from '../../components/UI/Modal/Modal';
import OrderSummary from '../../components/Burger/OrderSummary/OrderSummary';

const PRICES = {
    meat: 1.4,
    cheese: 0.4,
    bacon: 0.5,
    salad: 0.3
}

class BurgerBuilder extends Component {

    state = {
        ingredients: {
            meat: 0,
            cheese: 0,
            bacon: 0,
            salad: 0
        },
        totalPrice: 1,
        purchasable: false,
        showOrder: false
    }

    updatePurchaseState = (updatedIngredients) => {
        const keys = Object.keys(updatedIngredients);
        let sum = 0;
        for (let key of keys){
            sum = sum + updatedIngredients[key];
        }

        if (sum > 0){
            this.setState({purchasable: true});
        }
        else {
            this.setState({purchasable: false});
        }
    }

    addIngredientHandler = (type) => {
        const updatedCount = this.state.ingredients[type] + 1;
        const updatedIngredients = {
            ...this.state.ingredients
        };
        updatedIngredients[type] = updatedCount;
        const updatedPrice = this.state.totalPrice + PRICES[type];
        this.setState({ingredients: updatedIngredients, totalPrice: updatedPrice});
        this.updatePurchaseState(updatedIngredients);
    }

    removeIngredientHandler = (type) => {
        if (this.state.ingredients[type] <= 0 ){
            this.updatePurchaseState();
            return;
        }

        const updatedCount = this.state.ingredients[type] - 1;
        const updatedIngredients = {
            ...this.state.ingredients
        };
        updatedIngredients[type] = updatedCount;
        const updatedPrice = this.state.totalPrice - PRICES[type];
        this.setState({ingredients: updatedIngredients, totalPrice: updatedPrice});
        this.updatePurchaseState(updatedIngredients);
    }

    showOrderSummaryHandler = () => {
        this.setState({showOrder: true})
    }

    purchaseCancelHandler = () => {
        this.setState({showOrder: false})
    }

    purchaseContinueHandler = () => {
        alert("Your Order Was Submitted Successfuly!");
    }

    render(){

        const disabledInfo = {
            ...this.state.ingredients
        }

        for (let key in disabledInfo){
            disabledInfo[key] = disabledInfo[key] <= 0;
        }

        return(
            <Aux>
                <Burger ingredients={this.state.ingredients}/>
                <Modal show={this.state.showOrder} modalClosed={this.purchaseCancelHandler}>
                    <OrderSummary ingredients={this.state.ingredients} 
                                onCancel={this.purchaseCancelHandler}
                                onContinue={this.purchaseContinueHandler}
                                price={this.state.totalPrice}/>
                </Modal>
                <BuildControls 
                    addIngredient={this.addIngredientHandler} 
                    removeIngredient={this.removeIngredientHandler} 
                    disabled={disabledInfo}
                    price={this.state.totalPrice}
                    isPurchasable={this.state.purchasable}
                    showOrder={this.showOrderSummaryHandler}
                    />
            </Aux>
        );
    }
}

export default BurgerBuilder;