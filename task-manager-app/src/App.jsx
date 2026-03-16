import React from "react";
import Home from "./pages/Home";
import Header from "./components/Header";
import Footer from "./pages/Footer";
import "./style/main.css";
const App = () => {
    return (
        <div>
            <Header />
            <Home />
            <Footer />
        </div>
    );
};

export default App;
