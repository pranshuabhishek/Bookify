// import { createContext, useContext } from "react";
// import { useState } from "react";
// const cartContext=createContext(null)
// export const useCart=()=>useContext(cartContext);
// export const CartProvider=(props)=>{
 
//  const[cart,setCart]=useState([]);
//  const[result,setResult]=useState("");
//  const [data,setData]=useState([]);

 
//     return(
// <cartContext.Provider value={{setCart,cart,result,setResult,data,setData}}>{props.children}</cartContext.Provider>
//     )
// }

import { createContext, useContext, useState } from "react";

// Create context
const CartContext = createContext(null);

// Custom hook to use cart context
export const useCart = () => useContext(CartContext);

// Provider component
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);       // Cart items
  const [result, setResult] = useState("");   // Maybe for total price or messages
  const [data, setData] = useState([]);       // Extra data if needed

  return (
    <CartContext.Provider value={{ cart, setCart, result, setResult, data, setData }}>
      {children}
    </CartContext.Provider>
  );
};
