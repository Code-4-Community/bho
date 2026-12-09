import { Outlet } from 'react-router-dom';
import { Header } from '@components/Header';

/** Layout route: the header on every page, with the page below it. */
const AppShell: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default AppShell;
