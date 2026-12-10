import { useEffect } from 'react'

// Higher-Order Component: adds mount/unmount logging (dev only) to any component
const withLogger = (WrappedComponent, componentName = 'Component') => {
  const WithLogger = (props) => {
    useEffect(() => {
      if (import.meta.env.DEV) console.log(`${componentName} mounted`)
      return () => {
        if (import.meta.env.DEV) console.log(`${componentName} unmounted`)
      }
    }, [])

    return <WrappedComponent {...props} />
  }

  WithLogger.displayName = `withLogger(${componentName})`
  return WithLogger
}

export default withLogger
