import { Routes, Route } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import LandingView from './components/LandingView';
import MainView from './components/MainView';
import DetailView from './components/DetailView';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<LandingView />} />
        <Route path="category/:gender" element={<MainView />} />
        <Route path="product/:id" element={<DetailView />} />
      </Route>
    </Routes>
  );
};

export default App;