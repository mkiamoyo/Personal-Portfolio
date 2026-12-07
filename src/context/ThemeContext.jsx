import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useMemo
} from 'react'

const ThemeContext = createContext(null)

const initialState = {
  darkMode: true
}

// THEME REDUCER
function themeReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return {
        ...state,
        darkMode: !state.darkMode
      }

    case 'SET_DARK':
      return {
        ...state,
        darkMode: true
      }

    case 'SET_LIGHT':
      return {
        ...state,
        darkMode: false
      }

    default:
      return state
  }
}

// THEME PROVIDER
export function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(
    themeReducer,
    initialState
  )

  // UPDATE DOCUMENT THEME
  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      state.darkMode ? 'dark' : 'light'
    )
  }, [state.darkMode])

  // THEME ACTIONS
  const toggleTheme = useCallback(() => {
    dispatch({ type: 'TOGGLE_THEME' })
  }, [])

  const setDarkMode = useCallback(() => {
    dispatch({ type: 'SET_DARK' })
  }, [])

  const setLightMode = useCallback(() => {
    dispatch({ type: 'SET_LIGHT' })
  }, [])

  // MEMOIZED CONTEXT VALUE
  const contextValue = useMemo(() => ({
    darkMode: state.darkMode,
    toggleTheme,
    setDarkMode,
    setLightMode
  }), [
    state.darkMode,
    toggleTheme,
    setDarkMode,
    setLightMode
  ])

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  )
}

// CUSTOM THEME HOOK
export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error(
      'useTheme must be used inside ThemeProvider'
    )
  }

  return context
}