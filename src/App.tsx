import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import Dashboard from './pages/Dashboard';
import Readings from './pages/Readings';
import PestControl from './pages/PestControl';
import Genetics from './pages/Genetics';
import History from './pages/History';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="/readings" element={<Readings />} />
        <Route path="/pests" element={<PestControl />} />
        <Route path="/genetics" element={<Genetics />} />
        <Route path="/history" element={<History />} />
      </Route>
    </Routes>
  );
}

export default App;
