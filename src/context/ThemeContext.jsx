import { createContext, useContext, useReducer, useEffect } from 'react'

const ThemeContext = createContext()

const initialState = {
  darkMode: true
}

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

export function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(themeReducer, initialState)

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      state.darkMode ? 'dark' : 'light'
    )
  }, [state.darkMode])

  const toggleTheme = () => {
    dispatch({ type: 'TOGGLE_THEME' })
  }

  return (
    <ThemeContext.Provider
      value={{
        darkMode: state.darkMode,
        toggleTheme,
        dispatch
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}