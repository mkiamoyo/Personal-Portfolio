import { useEffect } from 'react'

function withLogger(WrappedComponent, componentName = 'Component') {
  function WithLogger(props) {

    useEffect(() => {
      console.log(`${componentName} mounted`)

      return () => {
        console.log(`${componentName} unmounted`)
      }
    }, [])

    return <WrappedComponent {...props} />
  }

  WithLogger.displayName = `withLogger(${componentName})`

  return WithLogger
}

export default withLogger