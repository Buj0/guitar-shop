import logo from "./logo.svg";
import "./App.css";
import { ApolloProvider } from "@apollo/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import client from "./ApolloClient";
import GuitarDetails from "./pages/GuitarDetails";
import Brands from "./pages/Brands";
import HomePage from "./pages/HomePage";
import LanguageSwitcher from "./components/LanguageSwitcher";

function App() {
  return (
    <>
      <LanguageSwitcher />
      <ApolloProvider client={client}>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/brands/:id" element={<Brands />} />
            <Route
              path="/guitars/:brandId/:modelId"
              element={<GuitarDetails />}
            />
          </Routes>
        </Router>
      </ApolloProvider>
    </>
  );
}

export default App;
