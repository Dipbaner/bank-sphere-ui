import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { useCustomerPath } from '../customer/useCustomerBanking'
import BankSphereLogo from './BankSphereLogo'

export default function CustomerPortal({ demoMode = false, basePath = '/customer' }) {
  const { user, logout, logoutAll } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const customerPath = useCustomerPath()
  const navigation = [
    { to: customerPath('/'), label: 'Overview', icon: 'OV', end: true },
    { to: customerPath('/profile'), label: 'Profile & security', icon: 'PS' },
    { to: customerPath('/accounts'), label: 'My accounts', icon: 'AC' },
    { to: customerPath('/transfer'), label: 'Transfer money', icon: 'TR' },
    { to: customerPath('/beneficiaries'), label: 'Beneficiaries', icon: 'BE' },
    { to: customerPath('/transactions'), label: 'Transactions', icon: 'TX' },
    { to: customerPath('/statements'), label: 'Statements', icon: 'ST' },
    { to: customerPath('/notifications'), label: 'Notifications', icon: 'NO' },
  ]
  const activeLink = navigation.find((item) =>
    item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)
  )
  const displayName = user?.email?.split('@')[0]?.replace(/[._-]/g, ' ') || (demoMode ? 'Alex Morgan' : 'Customer')
  const initials = displayName.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase()

  async function signOut(everywhere) {
    await (everywhere ? logoutAll() : logout())
    navigate('/login', { replace: true, state: { notice: 'You have been signed out.' } })
  }

  return (
    <div className="portal">
      <header className="portal-sidebar">
        <NavLink className="portal-brand" to={demoMode ? '/preview' : basePath} aria-label="BankSphere home">
          <BankSphereLogo />
        </NavLink>
        <div className="portal-nav-label">YOUR BANK</div>
        <nav className="portal-nav" aria-label="Customer navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `portal-nav-link${isActive ? ' active' : ''}`}
            >
              <span className="portal-nav-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="portal-sidebar-bottom">
          {!demoMode && <>
            <div className="portal-user">
              <div className="portal-avatar">{initials}</div>
              <div className="portal-user-info"><strong>{displayName}</strong><span>Customer account</span></div>
              <button className="portal-more" onClick={() => signOut(false)} aria-label="Sign out" title="Sign out">···</button>
            </div>
            <button className="portal-logout-all" onClick={() => signOut(true)}>Sign out everywhere</button>
          </>}
        </div>
      </header>

      <div className="portal-main">
        <header className="portal-topbar">
          <div className="portal-breadcrumb">BankSphere <span>/</span> {activeLink?.label || 'Overview'}</div>
          <div className="portal-topbar-right">
            {!demoMode && <NavLink className="portal-topbar-link" to="/change-password">Security</NavLink>}
            {!demoMode && <NavLink className="portal-topbar-link" to="/authenticator" target="_blank">Authenticator</NavLink>}
            <div className="portal-topbar-avatar" title={user?.email || 'Customer account'}>{initials}</div>
          </div>
        </header>
        <main className="portal-content">
          {demoMode && <p className="portal-data-note">Account information is illustrative. Transfers and account changes shown here do not affect real accounts.</p>}
          <Outlet />
        </main>
      </div>
    </div>
  )
}
