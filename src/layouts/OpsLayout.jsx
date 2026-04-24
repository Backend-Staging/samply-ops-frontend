import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Container, Navbar, NavbarBrand, Button, Nav, NavItem } from "reactstrap";
import classNames from "classnames";
import { opsApi } from "../services/opsApi";

const navLinkClass = ({ isActive }) =>
  classNames("nav-link px-3 py-2 rounded", isActive ? "bg-primary text-white" : "text-body-secondary");

const OpsLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    opsApi.logout();
    navigate("/ops/login", { replace: true });
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar
        color="light"
        light
        expand="lg"
        className="border-bottom px-3 flex-shrink-0"
      >
        <Button
          color="link"
          className="d-lg-none me-2 p-0"
          onClick={() => setSidebarOpen((o) => !o)}
          aria-label="Toggle sidebar"
        >
          <i className="bx bx-menu-alt-left font-size-24" />
        </Button>
        <NavbarBrand className="fw-semibold mb-0">
          <i className="bx bx-chip text-primary me-2" />
          AI Operations
        </NavbarBrand>
        <Nav className="ms-auto align-items-center" navbar>
          <NavItem>
            <Button color="secondary" outline size="sm" onClick={handleLogout}>
              <i className="bx bx-log-out-circle me-1" />
              Logout
            </Button>
          </NavItem>
        </Nav>
      </Navbar>

      <div className="d-flex flex-grow-1 overflow-hidden">
        <aside
          className={classNames(
            "border-end bg-body-tertiary flex-shrink-0",
            sidebarOpen ? "d-block" : "d-none d-lg-block",
            "ops-sidebar"
          )}
          style={{ width: 260, minHeight: "calc(100vh - 56px)" }}
        >
          <Nav vertical className="p-3 gap-1">
            <NavItem>
              <NavLink to="/ops" end className={navLinkClass}>
                <i className="bx bx-grid-alt me-2" />
                Overview
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink to="/ops/playground" className={navLinkClass}>
                <i className="bx bx-flask me-2" />
                AI Playground
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink to="/ops/chat" className={navLinkClass}>
                <i className="bx bx-message-dots me-2" />
                Chat Logs
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink to="/ops/voice" className={navLinkClass}>
                <i className="bx bx-microphone me-2" />
                Voice Logs
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink to="/ops/automation" className={navLinkClass}>
                <i className="bx bx-bot me-2" />
                Automation
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink to="/ops/leads" className={navLinkClass}>
                <i className="bx bx-user-plus me-2" />
                Leads
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink to="/ops/projects" className={navLinkClass}>
                <i className="bx bx-briefcase me-2" />
                Projects
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink to="/ops/errors" className={navLinkClass}>
                <i className="bx bx-error-circle me-2" />
                Errors
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink to="/ops/usage" className={navLinkClass}>
                <i className="bx bx-line-chart me-2" />
                Usage
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink to="/ops/costs" className={navLinkClass}>
                <i className="bx bx-dollar me-2" />
                Costs
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink to="/ops/review" className={navLinkClass}>
                <i className="bx bx-check-shield me-2" />
                Review Queue
              </NavLink>
            </NavItem>
          </Nav>
        </aside>

        <main className="flex-grow-1 overflow-auto">
          <Container fluid className="py-4">
            <Outlet />
          </Container>
        </main>
      </div>
    </div>
  );
};

export default OpsLayout;
