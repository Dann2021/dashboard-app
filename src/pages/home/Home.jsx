import clsx from "clsx";
import { Outlet } from "react-router-dom";
import { Breadcrumbs } from "../../composants";
import Header from "../../composants/Header";
import Sidebar from "../../composants/Sidebar";
import { useStateSidebar } from "../../context/Sidebarcontext";

export default function Home() {
  const { showSidebar } = useStateSidebar();

  return (
    <>
      <Header />
      <div className="aff-flex gap-3 ">
        <div className="bloc-myn-2 mh-1">
          <div
            className={clsx(
              "aff-myn-block w-full",
              showSidebar ? "aff-block" : "aff-none",
            )}
          >
            <Sidebar />
          </div>
        </div>

        <div
          className="w-full p-myn-3 mh-1"
          style={{ opacity: showSidebar ? 0.6 : 1, flex: 1 }}
        >
          <Breadcrumbs />
          <Outlet />
        </div>
      </div>
    </>
  );
}
