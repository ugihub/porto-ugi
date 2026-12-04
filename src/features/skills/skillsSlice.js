import { createSlice } from '@reduxjs/toolkit'

const skillsSlice = createSlice({
  name: 'skills',
  initialState: {
    activeCategory: 'all',
    searchQuery: '',
    activeSkillSlug: null,
    activeDetailTab: 'guide',
    activeUsageMode: 'coding-agent'
  },
  reducers: {
    setActiveCategory(state, action) {
      state.activeCategory = action.payload
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload
    },
    setActiveSkillSlug(state, action) {
      state.activeSkillSlug = action.payload
      state.activeDetailTab = 'guide'
      state.activeUsageMode = 'coding-agent'
    },
    clearActiveSkill(state) {
      state.activeSkillSlug = null
      state.activeDetailTab = 'guide'
      state.activeUsageMode = 'coding-agent'
    },
    setActiveDetailTab(state, action) {
      state.activeDetailTab = action.payload
    },
    setActiveUsageMode(state, action) {
      state.activeUsageMode = action.payload
    },
    resetFilters(state) {
      state.activeCategory = 'all'
      state.searchQuery = ''
    }
  }
})

export const {
  clearActiveSkill,
  resetFilters,
  setActiveCategory,
  setActiveDetailTab,
  setActiveSkillSlug,
  setActiveUsageMode,
  setSearchQuery
} = skillsSlice.actions

export default skillsSlice.reducer
