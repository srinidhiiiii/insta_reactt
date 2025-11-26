import { Link, useLocation } from "react-router-dom";

export default function Navigation() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  // For testing - in WordPress this will be handled by WordPress menu
  const menuItems = [
    { path: "/register", label: "Register" },
    { path: "/settings", label: "Settings" },
    { path: "/post-management", label: "Post Management" },
    { path: "/info", label: "Info" },
    { path: "/logs", label: "Logs" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="instaread-nav" style={{ 
      background: "#fff", 
      borderBottom: "1px solid #ddd", 
      padding: "1rem",
      marginBottom: "2rem"
    }}>
      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <h2 style={{ margin: 0, marginRight: "2rem" }}>Instaread</h2>
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            style={{
              padding: "0.5rem 1rem",
              textDecoration: "none",
              color: isActive(item.path) ? "#0073aa" : "#555",
              borderBottom: isActive(item.path) ? "2px solid #0073aa" : "none",
            }}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

