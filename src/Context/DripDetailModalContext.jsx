import { createContext, useCallback, useContext, useState } from "react";

const DripDetailModalContext = createContext(null);

export const useDripDetailModal = () => {
  const context = useContext(DripDetailModalContext);
  if (!context) {
    throw new Error("useDripDetailModal must be used within DripDetailModalProvider");
  }
  return context;
};

export const DripDetailModalProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [dripId, setDripId] = useState(null);

  const openDrip = useCallback((id) => {
    setDripId(id);
    setIsOpen(true);
  }, []);

  const closeDrip = useCallback(() => {
    setIsOpen(false);
    setDripId(null);
  }, []);

  return (
    <DripDetailModalContext.Provider value={{ isOpen, dripId, openDrip, closeDrip }}>
      {children}
    </DripDetailModalContext.Provider>
  );
};
