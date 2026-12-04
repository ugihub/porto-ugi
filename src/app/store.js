import { configureStore } from '@reduxjs/toolkit'
import languageReducer from '../features/language/languageSlice.js'
import portfolioReducer from '../features/portfolio/portfolioSlice.js'
import skillsReducer from '../features/skills/skillsSlice.js'

export const store = configureStore({
  reducer: {
    portfolio: portfolioReducer,
    skills: skillsReducer,
    language: languageReducer
  }
})
