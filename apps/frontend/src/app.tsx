import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import { Providers } from './providers';
import { routes } from './routes';

const router = createBrowserRouter(routes);

export const App: React.FC = () => {
  return (
    <Providers>
      <RouterProvider router={router} />
    </Providers>
  );
};

export default App;
