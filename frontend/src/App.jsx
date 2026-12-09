
import { BrowserRouter } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/common/ScrollToTop";
import AppRoutes from "./routes/AppRoutes";

const basename = import.meta.env.BASE_URL.replace(/\/+$/, "") || "/";

function App() {
  return (
    <BrowserRouter basename={basename}>
      <div className="min-h-screen">
        <ScrollToTop />
        <Navbar />

        <AppRoutes />

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
