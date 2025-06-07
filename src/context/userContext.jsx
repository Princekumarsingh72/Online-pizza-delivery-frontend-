import React, { createContext, useEffect, useState } from "react";
import { checkIn } from "../services/user.js";

export const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkInUser = async () => {
    setLoading(true);
    try {
      const response = await checkIn();
      if (response?.success) {
        setUser(response);
      } else {
        setUser(null);
      }
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkInUser();
  }, []);

  return (
    <UserContext.Provider value={{ user, loading, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
