
import { useAuth } from "../contexts/AuthContext.jsx";
import Navigation from "./Navigation.jsx";
import { useNavigate } from "react-router";

function Header() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    const result = await logout();

    if (result.success) {
      navigate("/login", { replace: true });
    } else {
      console.error(result.error);
    }
  }

  return (
    <header>
      <h1>TaskFlow</h1>

      <Navigation />

      {isAuthenticated && (
        <button onClick={handleLogout}>
          Log Out
        </button>
      )}
    </header>
  );
}

export default Header;
