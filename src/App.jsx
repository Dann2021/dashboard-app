import { BrowserRouter as Router } from "react-router-dom";
import { Conteneur } from "./composants";
import Routeur from "./router/Routeur";
export default function App() {



  // import du context

  return (
    <Router>
      <Conteneur>
        <Routeur />
      </Conteneur>

    </Router>
  );
}