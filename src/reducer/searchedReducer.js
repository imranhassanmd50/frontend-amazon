import { searched } from "../action";


export const searchedReducer = (state=[],action) =>{
    switch(action.type){
        case searched :
            return [...action.payload];
        default :
            return state
    }
}