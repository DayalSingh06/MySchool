import Navbar from "../Components/Navbars/PublicNavbar.jsx";
import Footer from "../Components/Navbars/PublicFooter.jsx";

import { Outlet } from "react-router-dom";

const PublicLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default PublicLayout;
