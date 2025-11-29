import { Link } from 'react-router-dom'
import { getRoutePath } from '@/config/get-route-path'

export default function Header() {
  return (
    <header className='w-full border-b border-blue-200/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'>
      <nav className='max-w-6xl mx-auto px-6'>
        <div className='flex items-center justify-between h-16'>
          <Link
            to={getRoutePath('home')}
            className='text-xl font-semibold bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-600 bg-clip-text text-transparent hover:from-blue-700 hover:via-cyan-600 hover:to-teal-700 transition-all'
          >
            Stories
          </Link>
        </div>
      </nav>
    </header>
  )
}
