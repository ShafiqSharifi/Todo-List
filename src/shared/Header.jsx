
import { useAuth } from "../contexts/AuthContext.jsx";

function Header() {
  const { isAuthenticated, logout } = useAuth();

  async function handleLogout() {
    await logout();
  }

  return (
    <header>
      <h1>TaskFlow</h1>

      {isAuthenticated && (
        <button onClick={handleLogout}>
          Log Out
        </button>
      )}
    </header>
  );
}

export default Header;
