import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useEffect, useState } from 'react'

const navItems = [
  { to: '/', label: 'Dashboard', icon: '⬡' },
  { to: '/transactions', label: 'Transactions', icon: '↕' },
  { to: '/budgets', label: 'Budgets', icon: '◎' },
  { to: '/categories', label: 'Categories', icon: '⊞' },
]


const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (!mobileOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }


  return (
    <>
      {/* Mobile top bar */}
      <header
        className={`
          lg:hidden fixed top-0 left-0 right-0 h-16 z-30
          flex items-center justify-between px-4
          bg-zinc-900/55 backdrop-blur-2xl backdrop-saturate-150
          border-b border-white/10
          shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.08)]
          transition-opacity duration-300
          ${mobileOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}
        `}
      >
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-400/25 to-transparent"
          aria-hidden="true"
        />
        <div>
          <h1 className="font-display text-lg font-bold text-white tracking-tight">
            Finance<span className="text-brand-400">Track</span>
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          className="
            w-10 h-10 flex items-center justify-center rounded-xl
            bg-white/[0.06] hover:bg-white/[0.12]
            border border-white/10
            text-zinc-100 text-xl
            shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]
            transition-all duration-200 active:scale-95
          "
        >
          ☰
        </button>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}


      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full
          lg:top-4 lg:left-4 lg:bottom-4 lg:h-auto lg:rounded-2xl
          w-72 lg:w-56
          flex flex-col z-50 overflow-hidden
          bg-zinc-900/50 backdrop-blur-2xl backdrop-saturate-150
          border-r border-white/10 lg:border lg:border-white/[0.12]
          shadow-[0_24px_48px_-12px_rgba(0,0,0,0.75),inset_0_1px_0_0_rgba(255,255,255,0.14)]
          transition-[transform,opacity] duration-300
          ${mobileOpen ? 'translate-x-0 opacity-100 pointer-events-auto' : '-translate-x-full opacity-0 pointer-events-none lg:translate-x-0 lg:opacity-100 lg:pointer-events-auto'}
        `}
      >
        {/* Glass ambient highlights */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-brand-500/15 blur-3xl" />
          <div className="absolute -bottom-16 -right-12 w-44 h-44 rounded-full bg-brand-400/10 blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.07] via-transparent to-black/25" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        </div>

        {/* Logo */}
        <div className="relative z-10 shrink-0 px-5 py-5 border-b border-white/[0.08] flex items-center justify-between gap-2">
          <div>
            <h1 className="font-display text-lg lg:text-xl font-bold text-white tracking-tight">
              Finance<span className="text-brand-400">Track</span>
            </h1>

            <p className="text-xs text-zinc-400/80 mt-1 font-mono">
              personal budget
            </p>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="
              lg:hidden w-8 h-8 flex items-center justify-center rounded-lg
              bg-white/[0.06] hover:bg-white/[0.12] border border-white/10
              text-zinc-300 hover:text-white text-base
              transition-all duration-150
            "
          >
            ✕
          </button>
        </div>

        {/* Navigation */}
        <nav className="relative z-10 flex-1 px-3 py-4 flex flex-col gap-1.5 overflow-y-auto">
          {navItems.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `
                group flex items-center gap-3 px-3.5 py-2.5 rounded-xl
                text-sm lg:text-[15px] font-medium
                transition-all duration-200 border

                ${
                  isActive
                    ? 'bg-brand-500/20 text-brand-400 border-brand-400/30 shadow-[0_4px_20px_-4px_rgba(34,197,94,0.28),inset_0_1px_0_0_rgba(255,255,255,0.14)] backdrop-blur-md'
                    : 'text-zinc-400 border-transparent hover:text-zinc-100 hover:bg-white/[0.07] hover:border-white/[0.09] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]'
                }
              `
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`
                      w-7 h-7 rounded-lg flex items-center justify-center text-base shrink-0
                      transition-colors duration-200
                      ${
                        isActive
                          ? 'bg-brand-400/15 text-brand-400'
                          : 'bg-white/[0.04] text-zinc-400 group-hover:bg-white/[0.08] group-hover:text-zinc-100'
                      }
                    `}
                  >
                    {icon}
                  </span>
                  <span className="truncate">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User */}
        <div className="relative z-10 shrink-0 px-3 py-4 border-t border-white/[0.08]">
          <div className="flex items-center gap-2.5 px-3 py-2.5 mb-2 rounded-xl bg-white/[0.04] border border-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
            <div className="w-8 h-8 rounded-lg bg-brand-500/15 border border-brand-400/25 text-brand-400 flex items-center justify-center text-xs font-bold shrink-0">
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-zinc-100 truncate">
                {user?.name}
              </p>
              <p className="text-xs text-zinc-400/80 truncate">
                {user?.email}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="
              w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl
              text-sm font-medium
              text-zinc-400 border border-transparent
              hover:text-red-400 hover:bg-red-500/15 hover:border-red-500/25
              hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]
              transition-all duration-200
            "
          >
            <span className="w-7 h-7 rounded-lg bg-white/[0.04] flex items-center justify-center text-base shrink-0">
              →
            </span>
            Logout
          </button>
        </div>
      </aside>
    </>
  )
}

export default Navbar