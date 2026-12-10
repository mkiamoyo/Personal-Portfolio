/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useMemo
} from 'react'

const STORAGE_KEY = 'portfolio-theme'

export const ThemeContext = createContext(null)

// Personal research feature: remember the visitor's theme with localStorage
const getInitialState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'light') return { darkMode: false }
    if (saved === 'dark') return { darkMode: true }
  } catch {
    // storage unavailable (private mode) - fall back to default
  }
  return { darkMode: true }
}

// THEME REDUCER
function themeReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return { ...state, darkMode: !state.darkMode }
    case 'SET_DARK':
      return { ...state, darkMode: true }
    case 'SET_LIGHT':
      return { ...state, darkMode: false }
    default:
      return state
  }
}

// THEME PROVIDER (uses props.children)
export function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(themeReducer, undefined, getInitialState)

  useEffect(() => {
    const mode = state.darkMode ? 'dark' : 'light'
    document.documentElement.setAttribute('data-theme', mode)
    try {
      localStorage.setItem(STORAGE_KEY, mode)
    } catch {
      // ignore
    }
  }, [state.darkMode])

  const toggleTheme = useCallback(() => dispatch({ type: 'TOGGLE_THEME' }), [])
  const setDarkMode = useCallback(() => dispatch({ type: 'SET_DARK' }), [])
  const setLightMode = useCallback(() => dispatch({ type: 'SET_LIGHT' }), [])

  const contextValue = useMemo(
    () => ({ darkMode: state.darkMode, toggleTheme, setDarkMode, setLightMode }),
    [state.darkMode, toggleTheme, setDarkMode, setLightMode]
  )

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
    throw new Error('useTheme must be used inside ThemeProvider')
  }
  return context
}
