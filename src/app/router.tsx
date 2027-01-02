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
          path: '/components-preview',
          lazy: async () => {
            const { ComponentsPreviewPage } = await import('@/pages/components-preview-page');
            return { Component: ComponentsPreviewPage };
          },
        },
        {
          path: '/button-preview',
          element: <Navigate to="/components-preview#buttons" replace />,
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
