import "./App.css";
import React, {useState} from "react";
import Navbar from "./Components/Navbar";
import News from './Components/News'; 

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoadingBar from "react-top-loading-bar";



const App = () => {  
  const apiKey = process.env.REACT_APP_NEWS_API;
  const [progress, setProgress] = useState(0);

    const router = createBrowserRouter([
      {
        path: "/",
        element: (
          <>
            <Navbar />
            <News
             setProgress={setProgress}

              apiKey={apiKey}
              key="General"
              pagesize={5}
              country="us"
              category="General"
            />
          </>
        ),
      },
      {
        path: "/business",
        element: (
          <>
            <Navbar />
            <News
           setProgress={setProgress}

              apiKey={apiKey}
              key="business"
              pagesize={5}
              country="us"
              category="business"
            />
          </>
        ),
      },
      {
        path: "/general",
        element: (
          <>
            <Navbar />
            <News
            setProgress={setProgress}

              apiKey={apiKey}
              key="general"
              pagesize={5}
              country="us"
              category="general"
            />
          </>
        ),
      },
      {
        path: "/sports",
        element: (
          <>
            <Navbar />
            <News
            setProgress={setProgress}

              apiKey={apiKey}
              key="sports"
              pagesize={5}
              country="us"
              category="sports"
            />
          </>
        ),
      },
      {
        path: "/entertainment",
        element: (
          <>
            <Navbar />
            <News
            setProgress={setProgress}

              apiKey={apiKey}
              key="entertainment"
              pagesize={5}
              country="us"
              category="entertainment"
            />
          </>
        ),
      },
      {
        path: "/health",
        element: (
          <>
            <Navbar />
            <News
            setProgress={setProgress}

              apiKey={apiKey}
              key="health"
              pagesize={5}
              country="us"
              category="health"
            />
          </>
        ),
      },
      {
        path: "/science",
        element: (
          <>
            <Navbar />
            <News
            setProgress={setProgress}

              apiKey={apiKey}
              key="science"
              pagesize={5}
              country="us"
              category="science"
            />
          </>
        ),
      },
      {
        path: "/technology",
        element: (
          <>
            <Navbar />
            <News
            setProgress={setProgress}

              apiKey={apiKey}
              key="technology"
              pagesize={5}
              country="us"
              category="technology"
            />
          </>
        ),
      },
    ]);

    return (
      <>
        <div>
          <RouterProvider router={router} />
          <LoadingBar color="#f11946" progress={progress} />
        </div>
      </>
    );
  
}
export default App;
