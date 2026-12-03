import type { RouteObject } from 'react-router-dom';

import AppShell from '@containers/app-shell';
import Placeholder from '@containers/placeholder';
import NotFound from '@containers/404';
import Test from '@containers/test';
import Design from '@containers/design';
import ComponentsPreview from '@containers/components-preview';

// Exported so tests can build a memory router from the real routes.
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppShell />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Placeholder title="Dashboard" /> },
      { path: 'today', element: <Placeholder title="Today’s Entry" /> },
      { path: 'entries', element: <Placeholder title="Past Entries" /> },
      {
        path: 'historical',
        element: <Placeholder title="Historical Import" />,
      },
      { path: 'pipeline', element: <Placeholder title="Pipeline Status" /> },
    ],
  },
  // Outside the shell: scaffolding and dev-only preview pages.
  {
    path: '/test',
    element: <Test />,
  },
  ...(import.meta.env.DEV
    ? [
        { path: '/design', element: <Design /> },
        { path: '/dev/components', element: <ComponentsPreview /> },
      ]
    : []),
];
