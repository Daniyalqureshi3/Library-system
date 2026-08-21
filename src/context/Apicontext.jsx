import { useContext, useReducer, createContext, useEffect } from "react";
import axios, { Axios } from "axios";

const Apicontext = createContext();

const initialstate={
list:[],
 novel: [],
 computer:[],
 science:[],
 History:[],
 romance:[],
 philosophy:[],
 mystery:[],
 poetry:[],
 biology:[],
 all:[],
 searchResults: []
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
         case"FETCH_SCIENCE":
         return{
            ...state,
            science: action.payload
         }
         case"FETCH_HISTORY":
         return{
            ...state,
            History: action.payload
         }
         case"FETCH_ROMANCE":
         return{
            ...state,
            romance: action.payload
         }
         case"FETCH_PHILOSOPHY":
         return{
            ...state,
          philosophy: action.payload
         }
         case"FETCH_MYSTERY":
         return{
            ...state,
          mystery: action.payload
         }
         case"FETCH_POETRY":
         return{
            ...state,
          poetry: action.payload
         }
         case"FETCH_BIOLOGY":
         return{
            ...state,
          biology: action.payload
         }
         case"FETCH_ALL":
         return{
            ...state,
          all: action.payload
         }
         case "SEARCH_BOOKS":
    return {
        ...state,
        searchResults: action.payload
    }
        default:
            return state
    }
} 

export const Apiprovider =({children})=>{
    const [state, dispatch] =useReducer(reducer, initialstate)

    const searchBooks = async (query) => {
    const res = await axios.get(
        `https://gutendex.com/books/?search=${query}`
    );

    dispatch({
        type: "SEARCH_BOOKS",
        payload: res.data.results
    });
};
    

useEffect(() => {
    const getdata = async () => {
        try {
            const res = await axios.get("https://gutendex.com/books/");
            const novel = await axios.get("https://gutendex.com/books/?search=novel");
            const computer = await axios.get("https://gutendex.com/books/?search=computer");
            const science = await axios.get("https://gutendex.com/books/?search=science");
            const History = await axios.get("https://gutendex.com/books/?search=History");
            const romance = await axios.get("https://gutendex.com/books/?search=romance");
            const philosophy = await axios.get("https://gutendex.com/books/?search=philosophy");
            const mystery = await axios.get("https://gutendex.com/books/?search=mystery");
            const poetry = await axios.get("https://gutendex.com/books/?search=poetry");
            const biology = await axios.get("https://gutendex.com/books/?search=biology");
            const pages = await Promise.all([
    axios.get("https://gutendex.com/books/?page=1"),
    axios.get("https://gutendex.com/books/?page=2"),
    axios.get("https://gutendex.com/books/?page=3"),
    axios.get("https://gutendex.com/books/?page=4"),
    axios.get("https://gutendex.com/books/?page=5"),
    axios.get("https://gutendex.com/books/?page=6"),
]);
const allBooks = pages.flatMap((page) => page.data.results);
dispatch({
    type: "FETCH_ALL",
    payload: allBooks
});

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
dispatch({
    type:"FETCH_SCIENCE",
    payload:science.data.results
})
dispatch({
    type:"FETCH_HISTORY",
    payload:History.data.results
})
dispatch({
    type:"FETCH_ROMANCE",
    payload:romance.data.results
})
dispatch({
    type:"FETCH_PHILOSOPHY",
    payload:philosophy.data.results
})
dispatch({
    type:"FETCH_MYSTERY",
    payload:mystery.data.results
})
dispatch({
    type:"FETCH_POETRY",
    payload:poetry.data.results
})
dispatch({
    type:"FETCH_BIOLOGY",
    payload:poetry.data.results
})

        } catch (error) {
           console.log("API ERROR:", error);
        }
    };

    getdata();

}, []);

    return(
      <Apicontext.Provider value={{state, dispatch, searchBooks}}>
        {children}
      </Apicontext.Provider>
    )
}
export const useApi=() => useContext(Apicontext) 