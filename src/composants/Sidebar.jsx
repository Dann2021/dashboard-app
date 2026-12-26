import { X } from "lucide-react";
import { useStateSidebar } from "../context/Sidebarcontext";
import { liensGeneral, liensProjets, liensSettings } from "../data/liens";
import Btn from "./Btn";
import SidebarNavigation from "./SidebarNavigation";

export default function Sidebar() {
  const { setShowSidebar } = useStateSidebar();
  return (
    <div className="sidebar-app p-1  over-cache">
      <div className="aff-flex jc-fin aff-myn-none mb-1">
        <Btn icon={X} onClick={() => setShowSidebar(false)} />
      </div>

      <div className="sidebar-nav mh-1 overy-auto overx-cache">
        <SidebarNavigation title={"général"} liens={liensGeneral} />
        <SidebarNavigation title={"projet"} liens={liensProjets} />
        {/*<SidebarNavigation title={"finances"} liens={liensFinances} />
                <SidebarNavigation title={"crm"} liens={liensCRM} />
                <SidebarNavigation title={"analytics"} liens={liensAnalytics} />*/}
        <SidebarNavigation title={"paramètres"} liens={liensSettings} />
      </div>
    </div>
  );
}
