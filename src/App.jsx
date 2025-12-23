import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import AnimatedCursor from './components/AnimatedCursor';

function App() {
  const location = useLocation();

  return (
    <>
      <AnimatedCursor />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Navigate to="/signin" replace />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
