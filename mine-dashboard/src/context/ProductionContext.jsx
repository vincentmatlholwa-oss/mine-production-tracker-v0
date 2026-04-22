import { createContext, useReducer, useEffect } from "react";
import { productionReducer } from "../reducers/productionReducer";

export const ProductionContext = createContext();

const initialState = {
  entries: [],
  targets: {
    ore: 0,
    waste: 0,
    grade: 0,
  },
};

export const ProductionProvider = ({ children }) => {
  const [state, dispatch] = useReducer(
    productionReducer,
    initialState,
    (init) => {
      const saved = localStorage.getItem("productionData");
      return saved ? JSON.parse(saved) : init;
    }
  );

  useEffect(() => {
    localStorage.setItem("productionData", JSON.stringify(state));
  }, [state]);

  return (
    <ProductionContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductionContext.Provider>
  );
};