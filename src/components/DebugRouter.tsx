// src/components/DebugRouter.tsx
import { useLocation } from "react-router-dom";

const DebugRouter = () => {
  const location = useLocation();
  
  // Only show in development
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 bg-black text-white p-2 rounded text-xs z-50 opacity-75">
      <div>Path: {location.pathname}</div>
      <div>Search: {location.search}</div>
      <div>Hash: {location.hash}</div>
    </div>
  );
};

export default DebugRouter;