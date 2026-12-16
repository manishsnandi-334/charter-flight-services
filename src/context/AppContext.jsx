import { AppContext } from "./appContextValue";
import useLocalStorage from "../hooks/useLocalStorage";

export default function AppProvider({ children }) {
  const [enquiries, setEnquiries] = useLocalStorage("cfs_enquiries", []);

  const addEnquiry = (data) => {
    const record = {
      id: `CFS-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      status: "New",
      ...data,
    };
    setEnquiries((prev) => [record, ...prev]);
    return record;
  };

  return (
    <AppContext.Provider value={{ enquiries, addEnquiry }}>
      {children}
    </AppContext.Provider>
  );
}