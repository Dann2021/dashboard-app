import { Sidebar } from "lucide-react";
import { useStateSidebar } from "../context/Sidebarcontext";
import Btn from "./Btn";
import Toolbar from "./Toolbar";

export default function Header() {

    const { toggleSidebar } = useStateSidebar()

    return (
        <div className="aff-flex jc-sb jc-myn-fin sticky haut-0 z-10 ai-mil gap-3 p-1" style={{ background: "var(--bg-main)", paddingLeft:0 , paddingRight:0 }}>
        
            <div className="aff-block aff-myn-none">
                <Btn icon={Sidebar} onClick={toggleSidebar} />
            </div>
            <Toolbar />
        </div>
    )
}
