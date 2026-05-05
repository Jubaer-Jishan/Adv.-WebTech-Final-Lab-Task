/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useMemo, useState } from 'react'
import PropTypes from 'prop-types'

export const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
})

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const bodyClassList = document.body.classList
    bodyClassList.remove('theme-light', 'theme-dark')
    bodyClassList.add(`theme-${theme}`)
  }, [theme])

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () =>
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light')),
    }),
    [theme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
}

export default ThemeProvider
