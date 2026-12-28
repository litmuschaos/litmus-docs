
import BrowserOnly from '@docusaurus/BrowserOnly'
import * as React from 'react'
import { Link } from 'react-router-dom'
import '../../css/breadcrumb.css'

const capitalize = str => {
  return str.replace(/^\w/, c => c.toUpperCase())
}

const Breadcrumb = () => {
  const [pathname, setPathname] = React.useState([])

  let intermediateRoutes = '/'

  return (
    <>
      <BrowserOnly>
        {() => {
          React.useEffect(() => {
            let temp = window.location.pathname.split('/')
            temp.unshift('Litmus Docs')
            setPathname(temp)
          }, [])
        }}
      </BrowserOnly>

      <div className="breadcrumb">
        {pathname.map((path, i) => {
          if (path) {
            intermediateRoutes += path !== 'Litmus Docs' ? path : ''
            const link = (
              <React.Fragment key={`${path}-${i}`}>
                {i < pathname.length - 1 ? (
                  <>
                    <Link
                      className="breadcrumb__link"
                      to={{ pathname: intermediateRoutes }}>
                      {capitalize(decodeURI(path))}
                    </Link>
                    <span className="breadcrumb__separator">{'>'}</span>
                  </>
                ) : (
                  <Link
                    className="breadcrumb__link breadcrumb__link--current"
                    to={{ pathname: intermediateRoutes }}>
                    {capitalize(decodeURI(path))}
                  </Link>
                )}
              </React.Fragment>
            )
            intermediateRoutes += '/'
            return link
          }

          return null
        })}
      </div>
    </>
  )
}

export { Breadcrumb }
