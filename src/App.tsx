import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { FindBabysitters } from './pages/parent/FindBabysitters';
import { FindFamilies } from './pages/babysitter/FindFamilies';
import { ChildrenManagement } from './pages/parent/ChildrenManagement';
import { MyListings } from './pages/shared/MyListings';
import { CreateListing } from './pages/shared/CreateListing';
import { Messages } from './pages/shared/Messages';
import { Notifications } from './pages/shared/Notifications';
import { UsersManagement } from './pages/admin/UsersManagement';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/find-babysitters"
            element={
              <ProtectedRoute allowedUserTypes={['parent']}>
                <FindBabysitters />
              </ProtectedRoute>
            }
          />

          <Route
            path="/find-families"
            element={
              <ProtectedRoute allowedUserTypes={['babysitter']}>
                <FindFamilies />
              </ProtectedRoute>
            }
          />

          <Route
            path="/children"
            element={
              <ProtectedRoute allowedUserTypes={['parent']}>
                <ChildrenManagement />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-listings"
            element={
              <ProtectedRoute allowedUserTypes={['parent', 'babysitter']}>
                <MyListings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-listings/new"
            element={
              <ProtectedRoute allowedUserTypes={['parent', 'babysitter']}>
                <CreateListing />
              </ProtectedRoute>
            }
          />

          <Route
            path="/messages"
            element={
              <ProtectedRoute>
                <Messages />
              </ProtectedRoute>
            }
          />

          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <Notifications />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/users"
            element={
              <ProtectedRoute allowedUserTypes={['admin']}>
                <UsersManagement />
              </ProtectedRoute>
            }
          />

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
