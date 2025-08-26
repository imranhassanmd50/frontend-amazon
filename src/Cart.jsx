import React, { useState } from "react";
import "./Cart.css";
import deleteButton from "./delete.png";
import plus from "./plus.png";
import { useDispatch, useSelector } from "react-redux";
import { noOfCartItem, removeCartItem } from "./action";

export const Cart = () => {
  const carVal = useSelector((state) => state.cart);
  const cartItem = useSelector((state) => state.cartItem.cartItems);
  const [plusVal, setPlusVal] = useState(1);
  let totalPrice = carVal.map((item)=> item.priceCents).reduce((a,c) => a+c,0)
  const dispatch = useDispatch();
  const handlePlus = (id) => {
    
      setPlusVal(plusVal + 1);
    // dispatch(noOfCartItem())
  };
  console.log(carVal);
  const handleDelete = () => {
      if(plusVal>0){

        setPlusVal(plusVal-1)
      }
   
  };

  const removeItem = (id) =>{
       let filteredArray = carVal.filter((item) => item._id !== id);
      console.log(filteredArray);
      dispatch(removeCartItem(filteredArray))
  }
  return (
    <div className="main">
      <div className="title">
        <h3>Shopping Cart</h3>
      </div>
      <div className="underline"></div>
      {carVal.map((item) => {
        const { _id, image, name, priceCents, rating, keywords } = item;
        return (
          <div className="product-main" key={_id}>
            <div className="product-div">
              <div className="product-img">
                <img src={image} alt="mobile" className="prod-img" />
              </div>
              <div className="product-details">
                <h4 className="name">Details : {name}</h4>
                <img src={rating.stars} alt="rating" />
                <div className="no-of-prod">
                  <img
                    src={deleteButton}
                    alt="delete"
                    className="deleteBtn"
                    onClick={() =>handleDelete(_id)}
                  />
                  <span className="count">{plusVal}</span>
                  <img
                    src={plus}
                    alt="plus"
                    className="plus"
                    onClick={() => handlePlus(_id)}
                  />
                </div>
                <button className="remove" onClick={() => removeItem(_id)}>Remove</button>
                <button className="buyNow">Buy Now</button>
              </div>
              <div id="price">
                <p>&#x20B9;{priceCents}</p>
              </div>
            </div>
            <div className="underline"></div>
          </div>
        );
      })}
      {
        carVal.length === 0 && (
          <h3 className="empty-container">OOPs All Products are removed from cart. Will see after shopping 😎!!!</h3>
        )
      }
      <div className="total-container">
        <p>Total Price : &#x20B9;<strong>{totalPrice}</strong> </p>
      </div>
    </div>
  );
};
