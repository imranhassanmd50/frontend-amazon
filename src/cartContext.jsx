import { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartVal, setCartVal] = useState(0);
  const [filteredData, setFilteredData] = useState([])
  const [isDataAvailable, setIsDataAvailable] = useState(true)
  return (
    <CartContext.Provider value={{ cartVal, setCartVal,filteredData, setFilteredData, isDataAvailable, setIsDataAvailable}}>
      {children}
    </CartContext.Provider>
  );
};