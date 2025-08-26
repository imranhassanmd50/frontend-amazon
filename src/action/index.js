
export const increament = 'INCREAMENT'
export const searched = 'SEARCHED'
export const cartclicked = 'CARTCLICKED'
export const cartitem = 'CARTITEM'
export const removecartitem = 'REMOVECARTITEM'





export const cartIncreament = (value) =>{
    return { type: increament, payload:value}
}

export const searchedData = (value) =>{
    return {type:searched, payload:value}
}

export const cartClicked = () => {
    return {type:cartclicked}
}

export const noOfCartItem = () => {
    return {type:cartitem}
}

export const removeCartItem = (value) => {
    return {type:removecartitem, payload:value}
}

