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
 advanture:[],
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
         case"FETCH_ADVANTURE":
         return{
            ...state,
          advanture: action.payload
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

            const [res, novel, computer, science, History, romance, philosophy, mystery, poetry, advanture] = await Promise.all([
  axios.get("https://gutendex.com/books/"),
  axios.get("https://gutendex.com/books/?search=novel"),
  axios.get("https://gutendex.com/books/?search=computer"),
  axios.get("https://gutendex.com/books/?search=science"),
  axios.get("https://gutendex.com/books/?search=History"),
  axios.get("https://gutendex.com/books/?search=romance"),
  axios.get("https://gutendex.com/books/?search=philosophy"),
  axios.get("https://gutendex.com/books/?search=mystery"),
  axios.get("https://gutendex.com/books/?search=poetry"),
  axios.get("https://gutendex.com/books/?search=adventure")  

]);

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
    type:"FETCH_ADVANTURE",
    payload:advanture.data.results
})

        } catch (error) {
           console.log("API ERROR:", error);
        }
    };

    getdata();

}, []);
const getAllBooks = async () => {
    const pages = await Promise.all([
        axios.get("https://gutendex.com/books/?page=3"),
        // axios.get("https://gutendex.com/books/?page=2"),
    ]);

    const allBooks = pages.flatMap((page) => page.data.results);

    dispatch({
        type: "FETCH_ALL",
        payload: allBooks
    });
};

    return(
      <Apicontext.Provider value={{state, dispatch, searchBooks, getAllBooks}}>
        {children}
      </Apicontext.Provider>
    )
}
export const useApi=() => useContext(Apicontext) 