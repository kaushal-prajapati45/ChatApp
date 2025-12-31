import {create} from 'zustand'

export const useThemeStore = create((set)=>({
    theme: localStorage.getItem("Chatiee-theme") ||"coffee",
    setTheme: (theme)=>{
        localStorage.setItem("Chatiee-theme",theme);
        set({theme});
    }
}))