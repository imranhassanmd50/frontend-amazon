import { cartclicked, cartitem, increament, removecartitem } from "../action";


export const cartReducer = (state=[],action) =>{
    switch(action.type){
        
        case increament :
 
            
            return [...state, ...action.payload];
        case removecartitem:
            return [...action.payload]
        default :
            return state
    }

}

export const cartClickedReducer = (state={isCartClicked:false},action) => {
    switch(action.type){
        case cartclicked :
            return {isCartClicked:!state.isCartClicked};
        default : 
            return state
    }
}

export const cartItemReducer = (state={cartItems:1},action) => {
    console.log(action.type);
    
    switch(action.type){
        case cartitem :
            return {...state,cartItems:state.cartItems+1};
        default:
            return state
    }
}