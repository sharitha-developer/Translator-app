import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Root from "./pages/root";
import HomePage from "./pages/Homepage";
import TranslatorPage from "./pages/TranslatorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
    ],
  },
  {
    path: "/translator",
    element: <Root />,
    children: [
      {
        index: true,
        element: <TranslatorPage />,
      },
    ],
  },

]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
