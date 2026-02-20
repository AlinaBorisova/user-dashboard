import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router";
import { router } from "./router.ts";
import './App.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />,
);