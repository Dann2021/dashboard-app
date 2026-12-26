import { createContext, useContext, useState } from "react";

const stateSidebar = createContext()



export default function SidebarProvider({children}) {

    const [showSidebar, setShowSidebar] = useState(false)

      const toggleSidebar = () => setShowSidebar((prev) => !prev)



    return (
        <stateSidebar.Provider value={{showSidebar, setShowSidebar, toggleSidebar}}>
            {children}
        </stateSidebar.Provider>
    )
}




// eslint-disable-next-line react-refresh/only-export-components
export const useStateSidebar = () => useContext(stateSidebar)