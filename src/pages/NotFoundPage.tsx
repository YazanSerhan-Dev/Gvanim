import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-3xl font-bold">הדף לא נמצא</h1>
      <Link to="/" className="mt-4 inline-block text-blue-800 underline">
        חזרה לדף הבית
      </Link>
    </div>
  )
}
