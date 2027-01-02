import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import { LoginPage } from '@/pages/login-page';
import { ProfilePage } from '@/pages/profile-page';

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/profile',
    element: <ProfilePage />,
  },
  ...(import.meta.env.DEV
    ? [
        {
          path: '/button-preview',
          lazy: async () => {
            const { ButtonPreviewPage } = await import('@/pages/button-preview-page');
            return { Component: ButtonPreviewPage };
          },
        },
      ]
    : []),
  {
    path: '*',
    element: <Navigate to="/login" replace />,
  },
]);

export function AppRouter() {
  return <RouterProvider router={appRouter} />;
}
