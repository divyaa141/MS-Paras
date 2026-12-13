import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  useLocation,
} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Header from "./Component/Header/Header";
import Home from "./Component/Home/Home";
import TileHome from "./Component/Tile-Home/TileHome";
import Footer from "./Component/Footer/Footer";
import BathwareHome from "./Component/BathwareHome/BathwareHome";
import CataloguesHome from "./Component/CataloguesHome/CataloguesHome";
import Wtbhome from "./Component/Wtbhome/Wtbhome";
import Mediahome from "./Component/Mediahome/Mediahome";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 80);
      return () => clearTimeout(timer);
    }
    if (window.pageYOffset > 0) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    return undefined;
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <div className="App">
      <Router>
        <ScrollManager />
        <Header />
        <main className="ps-main">
          <Switch>
            <Route exact path="/" component={Home} />
            <Route exact path="/tilehome" component={TileHome} />
            <Route exact path="/bathwarehome" component={BathwareHome} />
            <Route exact path="/catalogueshome" component={CataloguesHome} />
            <Route exact path="/wtbhome" component={Wtbhome} />
            <Route exact path="/mediahome" component={Mediahome} />
            <Route path="*" component={Home} />
          </Switch>
        </main>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
