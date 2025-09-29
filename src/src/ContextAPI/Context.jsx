import React,{createContext,useState} from "react";

const cartContext=createContext();

export default function Context({children}){
    let [userData,setUserData]=useState([]);
    const data={userData,setUserData};
    return(
        <>
            <cartContext.Provider value={data}>
                {children}
            </cartContext.Provider>
        </>
    )
}

export {cartContext};