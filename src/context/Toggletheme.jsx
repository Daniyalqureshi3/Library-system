import { useContext, useEffect, createContext, useReducer } from "react";

const Toggletheme = createContext();

const initialstate = {
    mode: JSON.parse(localStorage.getItem("mode")) || false,
};

const reducer = (state, action) => {
    switch (action.type) {
        case "TOGGLEMODE":
            return {
                ...state,
                mode: !state.mode
            };

        default:
            return state;
    }
};



export const Toggleprovider = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, initialstate);

    useEffect(() => {
        localStorage.setItem("mode", JSON.stringify(state.mode));
    }, [state.mode]);

    return (
        <Toggletheme.Provider value={{ state, dispatch }}>
            {children}
        </Toggletheme.Provider>
    );
};

export const usetheme = () => useContext(Toggletheme);