import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Common/Navbar";

import Footer from "./Common/Footer";
import HomePage from "./Components/Pages/HomePage";
import PrivacyPolicy from "./Components/Privacy/PrivacyPolicy";
import TermsAndConditions from "./Components/Privacy/TermsAndConditions";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-conditions" element={<TermsAndConditions />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
