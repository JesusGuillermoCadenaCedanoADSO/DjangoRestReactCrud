import { useAuth } from '../AuthContext.jsx';

const LogoutButton = () => {
  const { logout } = useAuth();

  return (
    <button className="bg-indigo-500 px-3 py-2 rounded-lg" onClick={logout}>
      Cerrar Sesión
    </button>
  );
};

export default LogoutButton;
