import { RouterProvider } from "react-router-dom";
import router from "./Router/router";

import './App.css';

function App() {
  return (
    <div className="max-w-[1920px] mx-auto">
      <RouterProvider router={router} />

    </div>
  );
}

export default App;
