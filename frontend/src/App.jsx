
import { BrowserRouter } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/common/ScrollToTop";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <BrowserRouter>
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
