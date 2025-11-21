import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import { TasksPage } from './pages/TaskPage';
import { TaskFormPage } from './pages/TaskFormPage';
import { Navigation } from './components/Navigation';
import {Toaster} from "react-hot-toast";


function Logout() {
  localStorage.clear();
  return <Navigate to="/login" />;
}

function RegisterAndLogout() {
  localStorage.clear();
  return <Register />;
}

function App(){
  return (
    <BrowserRouter>
      
        {/* <Navigation/> */}
        <Routes>
          {/* ✅ redirige raíz al login */}
          <Route path="/" element={<Navigate to="/login" />} />

          {/* ✅ rutas públicas */}
          <Route path="/login" element={<Login />} /> 
          <Route path="/register" element={<RegisterAndLogout />} />

          {/* ✅ rutas protegidas (solo si hay token) */}{/* ✅ ruta de logout */}
          {/* <div className='container mx-auto'> */}

            <Route
              path="/tasks"
              element={
                <ProtectedRoute>
                  <div>
                    <Navigation />
                    <TasksPage />
                  </div>
                </ProtectedRoute>
              }
            />
            <Route 
              path="/tasks-create"
              element={
                <ProtectedRoute>
                  <TaskFormPage/>
                </ProtectedRoute>
              }>
            </Route>
            <Route
            path="/tasks/:id"
            element={
              <ProtectedRoute>
                <TaskFormPage/>
              </ProtectedRoute>
            }>
            </Route>
          {/* </div> */}
          {/* ✅ logout */}
          <Route path="/logout" element={<Logout />} />

          {/* ✅ 404 */}
          <Route path="*" element={<NotFound />} />

        </Routes>
        <Toaster/>
      
    </BrowserRouter>
  )
}

export default App