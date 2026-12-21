import { Outlet, useLocation } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RouteSEO from "@/components/RouteSEO";
import images from "@/constants/images";

const PublicLayout = () => {
  // Papers are shown without the header and footer.
  const bare = /^\/read\//.test(useLocation().pathname);

  return (
    <div className="relative min-h-screen">
      <picture>
        <img src={images.research} alt="" className="fixed inset-0 z-0 h-full w-full object-cover" />
      </picture>
      <div className="relative z-10 flex min-h-screen flex-col">
        <RouteSEO />
        {!bare && <Navigation />}
        <main className="flex-1">
          <Outlet />
        </main>
        {!bare && <Footer />}
      </div>
    </div>
  );
};

export default PublicLayout;
