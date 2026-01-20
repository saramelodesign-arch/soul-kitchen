import { Outlet } from "react-router-dom";
import Navbar from "./Header/Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <>
      <header>
        <Navbar />
      </header>

      <main>
        <Outlet /> {/*sem isto as páginas não aparecem*/}
      </main>

      <footer>
        <Footer />
      </footer>
    </>
  );
}
