import {createContext,useContext} from 'react';
export const Language=createContext();
export const useLanguage=()=>useContext(Language);
