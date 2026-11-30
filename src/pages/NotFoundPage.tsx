import { Link } from 'react-router'
import { texts } from '../texts'

export default function NotFoundPage() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-3xl font-bold">{texts.notFound.title}</h1>
      <Link to="/" className="mt-4 inline-block text-blue-800 underline">
        {texts.notFound.backHome}
      </Link>
    </div>
  )
}
