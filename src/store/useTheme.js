import { create } from 'zustand';
import themes from '../Utils/Color';
import sfContraint from '../Utils/spacing';

console.log('sfContraint:', sfContraint);
const useTheme = create((set) => {
  return{
    themeMode: 'light',
  color: themes.light,
  statusBarStyle: 'dark',
  fSize:sfContraint.fontSize,
  spacing:sfContraint.spacing,
  

  toggleTheme: () =>
    set((state) => {
      if(state.themeMode==='dark'){
        return{themeMode:'light' , color : themes.light};
    } else {
      return {themeMode: 'dark', color: themes.dark};
    
    }
  })
}
});

export default useTheme;