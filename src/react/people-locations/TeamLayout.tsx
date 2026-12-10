import { NavLink, Outlet } from "react-router";

function getTabClass(state: { isActive: boolean }): string {
  return state.isActive ? "tab-btn active" : "tab-btn";
}

// The frame around all /team/... routes: heading and tabs
function TeamLayout() {
  return (
    <section className="view active">
      <h2>People &amp; Locations</h2>

      {/* The tabs are links, so the URL decides which tab is shown */}
      <div className="tab-bar">
        <NavLink to="/team/people" className={getTabClass}>
          People
        </NavLink>
        <NavLink to="/team/locations" className={getTabClass}>
          Locations
        </NavLink>
      </div>

      {/* The matching child route (people or locations) is rendered here */}
      <Outlet />
    </section>
  );
}

export default TeamLayout;
