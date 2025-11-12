import { Link } from 'react-router-dom'
import './notFound.css'

const NotFound = () => {
  return (
    <div className="not-found-page">
      <h1>404</h1>
      <p>We couldn&apos;t find the page you were looking for.</p>
      <Link to="/">Go back home</Link>
    </div>
  )
}

export default NotFound

