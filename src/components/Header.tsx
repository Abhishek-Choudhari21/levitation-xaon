export default function Header() {
  return (
    <header className="header">
      <div className="brand">
        <img src="/logo.png" alt="Levitation Logo" className="brand-logo" />

        <div className="brand-text">
          <span className="brand-main"></span>
          <span className="brand-sub"></span>
        </div>
      </div>

      <button className="login-btn">Login</button>
    </header>
  );
}
