import { Outlet } from 'react-router-dom';
import Navber from '../Component/Navber';
import Footer from '../Component/Footer';

const MainLayout = () => {
    return (
    <div className=''>
      <Navber />
      <Outlet />
      <Footer />
    </div>
    );
};

export default MainLayout;