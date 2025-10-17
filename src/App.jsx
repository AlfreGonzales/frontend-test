import { useRoutes } from "react-router-dom";
import { routes } from "./routes/routes";

function App() {
  const rutas = useRoutes(routes);
  return rutas;
}

export default App;
