import BankSphereLogo from './BankSphereLogo'

export default function AuthCard({ title, subtitle, children, footer, className = '' }) {
  return (
    <main className={`page${className ? ` ${className}` : ''}`}>
      <div className="card">
        <h1 className="brand"><BankSphereLogo /></h1>
        <h2>{title}</h2>
        {subtitle && <p className="muted">{subtitle}</p>}
        {children}
        {footer && <div className="footer">{footer}</div>}
      </div>
    </main>
  )
}