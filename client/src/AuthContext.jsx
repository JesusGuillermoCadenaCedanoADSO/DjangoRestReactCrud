import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios'; // Importa axios para la petición al backend
import api, { logoutAndRedirect } from './api';
import { ACCESS_TOKEN, REFRESH_TOKEN } from './constants';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // `user` será null cuando no haya info, o un objeto {id, username}
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Si hay token, pedir información del usuario al backend
    const access = localStorage.getItem(ACCESS_TOKEN);
    if (!access) return;

    let mounted = true;
    (async () => {
      try {
        const res = await api.get('user/me/');
        if (mounted) setUser(res.data);
      } catch (err) {
        console.error('No se pudo obtener el usuario actual', err);
        if (mounted) setUser(null);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  // login: almacenar tokens y user (cuando la respuesta del token incluye user)
  const login = ({ access, refresh, user: userFromToken }) => {
    if (access) localStorage.setItem(ACCESS_TOKEN, access);
    if (refresh) localStorage.setItem(REFRESH_TOKEN, refresh);
    if (userFromToken) {
      setUser(userFromToken);
    } else {
      // si no viene user en la respuesta, intentar obtenerlo desde backend
      (async () => {
        try {
          const res = await api.get('user/me/');
          setUser(res.data);
        } catch (err) {
          console.error('No se pudo obtener usuario tras login', err);
          setUser(null);
        }
      })();
    }
  };

  const logout = async () => {
    try {
      // 1. (Opcional) Llamada al backend para revocar el refresh token
      // Reemplaza '/api/logout' con tu endpoint real
      await axios.post('/api/logout', { 
        refresh: localStorage.getItem(REFRESH_TOKEN)
      }); 
    } catch (error) {
      console.error("Error al revocar el token en el backend", error);
      // Puedes manejar errores aquí, pero el logout del frontend debe continuar
    }

    // 2. Eliminar tokens del almacenamiento local (usar claves constantes)
    localStorage.removeItem(ACCESS_TOKEN);
    localStorage.removeItem(REFRESH_TOKEN);
    // Notificar a la app que el token ya no existe
    try {
      logoutAndRedirect();
    } catch (e) {
      window.dispatchEvent(new Event('tokenExpired'));
    }

    // 3. Actualizar el estado de autenticación en React
    setUser(null);

    // 4. Redirigir al usuario a la pantalla de login
    // Evitar depender de `useNavigate` para no requerir un Router
    // (algunas rutas o tests pueden renderizar el Provider fuera de un Router)
    try {
      window.location.href = '/login';
    } catch (e) {
      // como fallback, emitir evento y dejar que la app maneje la redirección
      window.dispatchEvent(new Event('tokenExpired'));
    }
  };

  return (
    <AuthContext.Provider value={{ user, logout, login }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);