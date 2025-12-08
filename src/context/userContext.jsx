import { createContext, useState, useEffect } from "react";
import { account, tablesDB } from "../lib/appwrite";

const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getLoggedInUser = async () => {
      const currentUser = await account.get();
      console.log("context",currentUser);
      const userProfile = await tablesDB.getRow({
          databaseId:'692554d7001e557a1acd',
          tableId:'users',
          rowId: currentUser.$id,
      })
      // console.log("userProfile",userProfile);
      setUser({email:userProfile.email, role:userProfile.role, $id:currentUser.$id, name:userProfile.fullName});

    };

    getLoggedInUser();
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export { UserContext, UserProvider };
