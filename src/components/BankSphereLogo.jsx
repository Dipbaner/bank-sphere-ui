export default function BankSphereLogo({ className = '', markOnly = false }) {
  return (
    <span className={`banksphere-logo${className ? ` ${className}` : ''}`}>
      <svg className="banksphere-logo-mark" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="19" fill="#eef5fb" stroke="#17396d" strokeWidth="3" />
        <ellipse cx="24" cy="24" rx="8" ry="18" fill="none" stroke="#18b4cb" strokeWidth="3" />
        <ellipse cx="24" cy="24" rx="17.5" ry="7.5" fill="none" stroke="#2d66ad" strokeWidth="3.5" transform="rotate(-32 24 24)" />
        <path d="M8.8 31.7c5.9 5.2 13.5 7.4 21.3 6" fill="none" stroke="#d7a64e" strokeLinecap="round" strokeWidth="2.5" />
        <circle cx="37.4" cy="13.1" r="2.6" fill="#d7a64e" />
      </svg>
      {!markOnly && (
        <span className="banksphere-wordmark">
          <span className="banksphere-wordmark-bank">Bank</span>
          <span className="banksphere-wordmark-sphere">Sphere</span>
        </span>
      )}
    </span>
  )
}
