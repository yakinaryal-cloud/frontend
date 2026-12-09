import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, loading, logout } = useAuth()
  const navigate = useNavigate()
  const [logoutError, setLogoutError] = useState('')

  const handleLogout = async () => {
    setLogoutError('')
    const result = await logout()

    if (result.success) {
      navigate('/login')
    } else {
      setLogoutError('Unable to log out. Please try again.')
    }
  }

  return (
    <header className='flex min-h-20 w-full flex-wrap items-center justify-between gap-4 bg-sky-500 px-5 py-3 shadow-md sm:px-10'>

      <Link to='/' className='text-2xl font-bold text-white'>
        database
      </Link>

      <nav aria-label='Main navigation' className='flex items-center gap-2 sm:gap-6'>

        <Link
          to='/about'
          className='text-white font-medium hover:bg-white hover:text-sky-500 px-4 py-2 rounded-lg transition'
        >
          About
        </Link>

        <a
          href=""
          className='text-white font-medium hover:bg-white hover:text-sky-500 px-4 py-2 rounded-lg transition'
        >
          Services
        </a>

        <a
          href=""
          className='text-white font-medium hover:bg-white hover:text-sky-500 px-4 py-2 rounded-lg transition'
        >
          Courses
        </a>

        <a
          href=""
          className='text-white font-medium hover:bg-white hover:text-sky-500 px-4 py-2 rounded-lg transition'
        >
          Contact
        </a>

      </nav>

      <div className='flex min-h-10 items-center gap-3'>
        {logoutError && (
          <span className='text-sm font-medium text-white' role='alert'>
            {logoutError}
          </span>
        )}
        {!loading && (user ? (
          <>
            <span className='font-semibold text-white' aria-live='polite'>
              {user.firstname || 'Account'}
            </span>
            <button
              className='bg-white px-5 py-2 font-semibold text-sky-600 transition hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
              onClick={handleLogout}
              type='button'
            >
              Log out
            </button>
          </>
        ) : (
          <Link
            className='bg-white px-5 py-2 font-semibold text-sky-600 transition hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
            to='/login'
          >
            Login
          </Link>
        ))}
      </div>

    </header>
  )
}

export default Navbar