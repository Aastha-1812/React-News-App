import "./App.css";
import LoadingBar from "react-top-loading-bar";
import News from "./components/News";
import React, { useState } from "react";
import NavBar from "./components/NavBar";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";

export default function App() {
  const [progress, setProgress] = useState(0);
  return (
    <div>
      <Router>
        <NavBar />
        <LoadingBar color="#f11946" progress={progress} height={3} />
        <Routes>
          <Route
            path="/"
            element={
              <News
                setProgress={setProgress}
                country="us"
                key="general"
                category="general"
              />
            }
          ></Route>
          <Route
            path="/science"
            element={
              <News
                setProgress={setProgress}
                country="us"
                key="science"
                category="science"
              />
            }
          ></Route>
          <Route
            path="/technology"
            element={
              <News
                setProgress={setProgress}
                country="us"
                key="technology"
                category="technology"
              />
            }
          ></Route>
          <Route
            path="/sports"
            element={
              <News
                setProgress={setProgress}
                country="us"
                key="sports"
                category="sports"
              />
            }
          ></Route>
          <Route
            path="/health"
            element={
              <News setProgress={setProgress} country="us" category="health" />
            }
          ></Route>
          <Route
            path="/business"
            key="business"
            element={
              <News
                setProgress={setProgress}
                country="us"
                key="health"
                category="business"
              />
            }
          ></Route>
          <Route
            path="/entertainment"
            element={
              <News
                setProgress={setProgress}
                country="us"
                key="entertainment"
                category="entertainment"
              />
            }
          ></Route>
        </Routes>
      </Router>
    </div>
  );
}
