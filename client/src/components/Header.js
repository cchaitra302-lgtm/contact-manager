const Header = ({ onLogout }) => {
  return (
    <div className="header">
      <div className="Header-container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>
          <i className="fas fa-book-open" style={{ color: "var(--accent)", marginRight: 10, fontSize: 16 }} />
          {"Contact Manager"}
        </h2>
        {onLogout && (
          <button className="btn-primary" style={{ padding: "6px 10px", fontSize: "12px", height: "auto" ,width: "auto" }} onClick={onLogout}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
};

export default Header;
