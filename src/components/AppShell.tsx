
import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import logoWhite from "../assets/logo-white.png";
import { useAuth } from "../context/useAuth.ts";
import { mediaCacheKey } from "../lib/imageUpload.ts";
import { needsProfileCompletion } from "../lib/paths.ts";
import { MediaImage } from "./MediaImage.tsx";
import { Icon } from "./ui.tsx";

const userLinks: Array<{
  to: string;
  label: string;
  icon: string;
  end?: boolean;
}> = [
  { to: "/profile", label: "My Profile", icon: "profile" },
  { to: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { to: "/learning", label: "My Learning", icon: "learning" },
  { to: "/certificates", label: "My Certificates", icon: "certificate" },
];

const adminCertificationLinks: Array<{
  to: string;
  label: string;
  icon: string;
  end?: boolean;
}> = [
  { to: "/admin", label: "Dashboard", icon: "dashboard", end: true },
  { to: "/admin/courses", label: "Course Management", icon: "courses" },
  { to: "/admin/curriculum", label: "Module & Lesson Management", icon: "modules" },
  { to: "/admin/users", label: "User Management", icon: "users" },
  { to: "/admin/enrollments", label: "Enrollments", icon: "enrollments" },
  { to: "/admin/certificates", label: "Certificates", icon: "certificate" },
  { to: "/admin/reports", label: "Reports", icon: "reports" },
];

const adminWebsiteLinks: Array<{
  to: string;
  label: string;
  icon: string;
  end?: boolean;
}> = [
  { to: "/admin/website", label: "Website Dashboard", icon: "dashboard", end: true },
  { to: "/admin/website/home", label: "Home Page Management", icon: "courses" },
  { to: "/admin/website/about", label: "About Us Management", icon: "profile" },
  { to: "/admin/website/services", label: "Service Management", icon: "modules" },
  { to: "/admin/website/programs", label: "Training Program Management", icon: "learning" },
  { to: "/admin/website/camps", label: "Training Camp Management", icon: "enrollments" },
  { to: "/admin/website/workshops", label: "Workshop Management", icon: "assessment" },
  { to: "/admin/website/blogs", label: "Blog Management", icon: "courses" },
  { to: "/admin/website/blog-categories", label: "Blog Category Management", icon: "modules" },
  { to: "/admin/website/gallery", label: "Gallery Management", icon: "certificate" },
  { to: "/admin/website/testimonials", label: "Testimonial Management", icon: "users" },
  { to: "/admin/website/faqs", label: "FAQ Management", icon: "reports" },
  { to: "/admin/website/enquiries", label: "Contact Enquiries", icon: "profile" },
  { to: "/admin/website/registrations", label: "Event Registrations", icon: "enrollments" },
  { to: "/admin/website/legal", label: "Legal Page Management", icon: "certificate" },
  { to: "/admin/website/settings", label: "Website Settings", icon: "dashboard" },
];

export function AppShell() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const profileLocked = Boolean(user && needsProfileCompletion(user));

  const [collapsed, setCollapsed] = useState(
    () => (localStorage.getItem("iriswellness-sidebar") ?? localStorage.getItem("spa-sidebar")) === "collapsed"
  );

  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [certOpen, setCertOpen] = useState(true);
  const [webOpen, setWebOpen] = useState(true);

  useEffect(() => {
    localStorage.setItem(
      "iriswellness-sidebar",
      collapsed ? "collapsed" : "expanded"
    );
  }, [collapsed]);

  useEffect(() => {
    if (user?.role === "USER" && profileLocked && location.pathname !== "/profile") {
      navigate("/profile", { replace: true });
    }
  }, [user?.role, profileLocked, location.pathname, navigate]);

  async function signOut() {
    setLeaving(true);

    try {
      await logout();
    } finally {
      navigate("/", { replace: true });
    }
  }

  return (
    <div
      className={`app-shell${collapsed ? " is-collapsed" : ""}${
        open ? " is-open" : ""
      }`}
    >
      {/* CSS INSIDE EXISTING FILE */}
      <style>{`
        /* Small sidebar toggle */

        .sidebar-toggle {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 10px;
          width: calc(100% - 28px);
          height: 38px;
          margin: 12px 14px 20px;
          padding: 0 12px;
          box-sizing: border-box;
          border: none;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.10);
          color: #ffffff;
          cursor: pointer;
          overflow: hidden;
          transition: background 0.2s ease;
        }

        .sidebar-toggle:hover {
          background: rgba(255, 255, 255, 0.18);
        }

        .sidebar-toggle-symbol {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 18px;
          height: 18px;
          font-size: 18px;
          font-weight: 600;
          line-height: 1;
          flex-shrink: 0;
        }

        .sidebar-toggle-text {
          font-size: 12px;
          font-weight: 500;
          white-space: nowrap;
        }

        /* Collapsed sidebar toggle */

        .app-shell.is-collapsed .sidebar-toggle {
          width: 38px;
          height: 38px;
          margin: 12px auto 20px;
          padding: 0;
          justify-content: center;
        }

        .app-shell.is-collapsed .sidebar-toggle-text {
          display: none;
        }

        /* Hide old topbar */

        .app-topbar {
          display: none;
        }

        /* Mobile controls */

        .shell-mobile-menu {
          display: none;
        }

        .sidebar-mobile-close {
          display: none;
        }

        .sidebar-section-toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          margin: 10px 0 4px;
          padding: 8px 12px;
          border: 0;
          border-radius: 10px;
          background: rgba(255,255,255,0.08);
          color: #f4efe6;
          cursor: pointer;
          font: inherit;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          font-size: 11px;
        }

        @media (max-width: 768px) {
          .sidebar-toggle {
            display: none !important;
          }

          .shell-mobile-menu {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            margin: 12px 16px;
            padding: 8px;
            position: relative;
            z-index: 2;
          }

          .shell-mobile-menu svg {
            width: 20px;
            height: 20px;
          }

          .sidebar-mobile-close {
            display: block;
            margin: 12px 14px 20px;
            padding: 10px 14px;
            border: 1px solid rgba(255,255,255,0.2);
            border-radius: 10px;
            background: transparent;
            color: white;
            cursor: pointer;
          }
        }
      `}</style>

      {/* MOBILE BACKDROP */}
      <button
        type="button"
        className="shell-backdrop"
        aria-label="Close menu"
        onClick={() => setOpen(false)}
      />

      {/* SIDEBAR */}
      <aside className="app-sidebar">

        {/* BRAND */}
        <div className="sidebar-brand">
          <img src={logoWhite} alt="IRISH Wellness" className="sidebar-logo" />
          <strong className="sidebar-subbrand">
            {user?.role === "ADMIN"
              ? "Administration"
              : "Certification"}
          </strong>
        </div>
        {user?.role === "USER" ? (
          <div className="sidebar-identity" title={user.name}>
            {mediaCacheKey(user.profilePhoto, user.updatedAt) ? (
              <MediaImage
                file={mediaCacheKey(user.profilePhoto, user.updatedAt)}
                alt=""
                className="sidebar-identity-photo"
              />
            ) : (
              <span className="sidebar-identity-fallback" aria-hidden="true">
                {(user.name || "U").trim().charAt(0).toUpperCase()}
              </span>
            )}
            <span className="sidebar-identity-name">{user.name}</span>
          </div>
        ) : null}

        {/* SMALL SIDEBAR TOGGLE */}
        <button
          type="button"
          className="sidebar-toggle desktop-only"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          onClick={() => setCollapsed((value) => !value)}
        >
          <span className="sidebar-toggle-symbol">
            {collapsed ? "»" : "«"}
          </span>

          {!collapsed && (
            <span className="sidebar-toggle-text">
              Collapse Menu
            </span>
          )}
        </button>

        {/* MOBILE CLOSE */}
        <button
          type="button"
          className="sidebar-mobile-close"
          onClick={() => setOpen(false)}
        >
          Close Menu ×
        </button>

        {/* NAVIGATION */}
        <nav aria-label="Primary">
          {user?.role === "ADMIN" ? (
            <>
              <button type="button" className="sidebar-section-toggle" onClick={() => setCertOpen((value) => !value)} aria-expanded={certOpen}>
                <span>Certification Management</span>
                <strong>{certOpen ? "−" : "+"}</strong>
              </button>
              {certOpen ? adminCertificationLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end ?? false}
                  className={({ isActive }) => `sidebar-link${isActive ? " is-active" : ""}`}
                  onClick={() => setOpen(false)}
                >
                  <Icon name={link.icon} />
                  <span>{link.label}</span>
                </NavLink>
              )) : null}
              <button type="button" className="sidebar-section-toggle" onClick={() => setWebOpen((value) => !value)} aria-expanded={webOpen}>
                <span>Website Management</span>
                <strong>{webOpen ? "−" : "+"}</strong>
              </button>
              {webOpen ? adminWebsiteLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end ?? false}
                  className={({ isActive }) => `sidebar-link${isActive ? " is-active" : ""}`}
                  onClick={() => setOpen(false)}
                >
                  <Icon name={link.icon} />
                  <span>{link.label}</span>
                </NavLink>
              )) : null}
            </>
          ) : userLinks.map((link) => {
            const locked = profileLocked && link.to !== "/profile";
            if (locked) {
              return (
                <span
                  key={link.to}
                  className="sidebar-link is-disabled"
                  aria-disabled="true"
                  title="Complete your profile to access this section"
                >
                  <Icon name={link.icon} />
                  <span>{link.label}</span>
                </span>
              );
            }
            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end ?? link.to === "/dashboard"}
                className={({ isActive }) =>
                  `sidebar-link${isActive ? " is-active" : ""}`
                }
                onClick={() => setOpen(false)}
              >
                <Icon name={link.icon} />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* LOGOUT */}
        <button
          type="button"
          className="sidebar-link sidebar-logout"
          onClick={signOut}
          disabled={leaving}
        >
          <Icon name="logout" />
          <span>
            {leaving ? "Signing out…" : "Logout"}
          </span>
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <div className="app-main">

        {/* MOBILE HEADER */}
        <div className="shell-mobile-header">
          <button
            type="button"
            className="shell-icon-button shell-mobile-menu"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Icon name="modules" />
          </button>
          <img src={logo} alt="IRISH Wellness" className="shell-mobile-logo" />
        </div>

        {/* PAGES */}
        <div className="app-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
