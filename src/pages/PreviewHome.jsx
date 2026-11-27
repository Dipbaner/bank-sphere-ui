import { Link } from 'react-router-dom'
import BankSphereLogo from '../components/BankSphereLogo'

const portals = [
  {
    role: 'Personal banking',
    tag: 'PERSONAL BANKING',
    path: '/preview/customer',
    icon: 'CU',
    tone: 'blue',
    description: 'Manage your accounts, payments, beneficiaries, and statements in one place.',
    features: ['View account balances', 'Make a payment', 'Manage beneficiaries', 'Download statements'],
  },
  {
    role: 'Employee services',
    tag: 'EMPLOYEE ACCESS',
    path: '/preview/employee',
    icon: 'EM',
    tone: 'green',
    description: 'Support customers and manage day-to-day banking requests.',
    features: ['Find customer accounts', 'Review applications', 'Monitor transactions', 'Manage service requests'],
  },
  {
    role: 'Bank administration',
    tag: 'ADMINISTRATION',
    path: '/preview/admin',
    icon: 'AD',
    tone: 'violet',
    description: 'Oversee user access, account operations, and bank-wide activity.',
    features: ['Review bank activity', 'Manage users and accounts', 'Review audit history', 'Set operating policies'],
  },
]

export default function PreviewHome() {
  return (
    <main className="preview-home">
      <header className="preview-home-header">
        <Link className="preview-home-brand" to="/"><BankSphereLogo /></Link>
        <Link className="preview-login-link" to="/login">Sign in</Link>
      </header>
      <section className="preview-home-hero">
        <p className="portal-eyebrow">BANKSPHERE · PERSONAL FINANCES, CLEARLY MANAGED</p>
        <h1>Your banking, in one place.</h1>
        <p>Manage everyday finances, payments, and account details from one place.</p>
        <div className="preview-home-hero-art" aria-hidden="true">
          <BankSphereLogo markOnly />
        </div>
      </section>
      <section className="preview-role-grid" aria-label="Banking services">
        {portals.map((portal) => (
          <article className="preview-role-card" key={portal.role}>
            <div className={`preview-role-icon ${portal.tone}`}>{portal.icon}</div>
            <span className="preview-role-tag">{portal.tag}</span>
            <h2>{portal.role}</h2>
            <p>{portal.description}</p>
            <ul>{portal.features.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}</ul>
            <Link className="portal-button portal-button-primary" to={portal.path}>Continue <span>→</span></Link>
          </article>
        ))}
      </section>
      <footer className="preview-home-footer">Account information shown here is illustrative. Payments and account changes are simulated and do not affect real accounts.</footer>
    </main>
  )
}
