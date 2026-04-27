import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MotionObserver from "../components/MotionObserver";

function MainLayout({ children }) {
  return (
    <div className="page-shell min-h-screen">
      <MotionObserver />
      <Navbar />
      <main className="pt-24">{children}</main>
      <Footer />
    </div>
  );
}

export default MainLayout;
