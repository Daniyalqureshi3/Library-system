import { useContext, useReducer, createContext, useEffect } from "react";
import axios from "axios";

const Apicontext = createContext();

const initialstate={
list:[],
 novel: [],
 computer:[],
}

const reducer=(state, action)=>{
    switch(action.type){
        case"FETCH_BOOKS":
        return{
             ...state,
        list: action.payload
        } 
        case "FETCH_NOVELS":
        return {
             ...state,
        novel: action.payload
         }
         case"FETCH_COMPUTER":
         return{
            ...state,
            computer: action.payload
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
            const novel = await axios.get("https://gutendex.com/books/?search=novel");
            const computer = await axios.get("https://gutendex.com/books/?search=computer");

        dispatch({
    type: "FETCH_BOOKS",
    payload: res.data.results
});
        dispatch({
            type:"FETCH_NOVELS",
            payload:novel.data.results
        })
       dispatch({
    type: "FETCH_COMPUTER",
    payload: computer.data.results
})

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