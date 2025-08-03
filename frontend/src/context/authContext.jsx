import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const UserContext = createContext();

// AuthContext component
const AuthContext = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setloading] = useState(true)

  useEffect(() => {
    const verifyUser = async () => {
        
        
        try {
        const token = localStorage.getItem('token');
        if(token){
        const response = await axios.get("http://localhost:5000/api/auth/verify", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log(response)

        if (response.data.success) {
          setUser(response.data.user);
        } 
        else {
          setUser(null)
          setloading(false)
        }
    }
      } catch (error) {
        if (error.response && !error.response.data.error) {
          setUser(null)
        }
      }
      finally{
        setloading(false)
      }
    };

    verifyUser();
  }, []);

  const login = (user) => {
    setUser(user);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  return (
    <UserContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </UserContext.Provider>
  );
};

export const useAuth = () => useContext(UserContext);
export default AuthContext;