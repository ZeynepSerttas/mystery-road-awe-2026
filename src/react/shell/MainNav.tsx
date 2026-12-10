import { NavLink } from "react-router";

const navItems: { path: string; label: string }[] = [
  { path: "/dashboard", label: "Dashboard" },
  { path: "/evidence", label: "Evidence" },
  { path: "/team", label: "People & Locations" },
  { path: "/timeline", label: "Timeline" },
  { path: "/workspace", label: "Workspace" },
];

function MainNav() {
  return (
    <nav className="main-nav" aria-label="Main navigation">
      {navItems.map((item) => (
        // NavLink knows by itself if it is active. "/team" is also active for
        // everything below it, like "/team/people".
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) => (isActive ? "nav-btn active" : "nav-btn")}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default MainNav;
