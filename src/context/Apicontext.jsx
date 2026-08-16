import { useContext, useReducer, createContext, useEffect } from "react";
import axios from "axios";

const Apicontext = createContext();

const initialstate={
list:[]
}

const reducer=(state, action)=>{
    switch(action.type){
        case"FETCH_BOOKS":
        return{
             ...state,
        list: action.payload
        } 
        default:
            return state
    }
} 

export const Apiprovider =({children})=>{
    const [state, dispatch] =useReducer(reducer, initialstate)

useEffect(() => {
    const getdata = async () => {
        try {
            const res = await axios.get("https://gutendex.com/books/");

        dispatch({
    type: "FETCH_BOOKS",
    payload: res.data.results
});

        } catch (error) {
            console.log(error);
        }
    };

    getdata();
}, []);

    return(
      <Apicontext.Provider value={{state, dispatch}}>
        {children}
      </Apicontext.Provider>
    )
}
export const useApi=() => useContext(Apicontext) 