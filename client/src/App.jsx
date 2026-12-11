
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import Releases from "./pages/Releases";
import Incidents from "./pages/Incidents";
import DeploymentDetails from "./pages/DeploymentDetails";

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/releases" element={<Releases />} />
          <Route path="/incidents" element={<Incidents />} />
          <Route path="/deployments" element={<DeploymentDetails />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
