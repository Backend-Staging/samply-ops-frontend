import PropTypes from 'prop-types';
import React from "react";

import { Routes, Route } from "react-router-dom";
import { connect } from "react-redux";

// Import Routes all
import { userRoutes, authRoutes } from "./routes/allRoutes";

// Import all middleware
import Authmiddleware from "./routes/middleware/Authmiddleware";
import OpsProtectedRoute from "./routes/OpsProtectedRoute";

// layouts Format
import VerticalLayout from "./components/VerticalLayout/";
import HorizontalLayout from "./components/HorizontalLayout/";
import NonAuthLayout from "./components/NonAuthLayout";
import OpsLayout from "./layouts/OpsLayout";

import OpsLogin from "./pages/ops/OpsLogin";
import OpsDashboard from "./pages/ops/OpsDashboard";
import ChatLogsPage from "./pages/ops/ChatLogsPage";
import VoiceLogsPage from "./pages/ops/VoiceLogsPage";
import AutomationRunsPage from "./pages/ops/AutomationRunsPage";
import LeadsPage from "./pages/ops/LeadsPage";
import ProjectsPage from "./pages/ops/ProjectsPage";
import ErrorLogsPage from "./pages/ops/ErrorLogsPage";
import UsageLogsPage from "./pages/ops/UsageLogsPage";
import CostsPage from "./pages/ops/CostsPage";
import ReviewQueuePage from "./pages/ops/ReviewQueuePage";
import AiPlaygroundPage from "./pages/ops/AiPlaygroundPage";

// Import scss
import "./assets/scss/theme.scss";

// Import Firebase Configuration file
// import { initFirebaseBackend } from "./helpers/firebase_helper"

import fakeBackend from "./helpers/AuthType/fakeBackend";

// Activating fake backend
fakeBackend();

// const firebaseConfig = {
//   apiKey: process.env.REACT_APP_APIKEY,
//   authDomain: process.env.REACT_APP_AUTHDOMAIN,
//   databaseURL: process.env.REACT_APP_DATABASEURL,
//   projectId: process.env.REACT_APP_PROJECTID,
//   storageBucket: process.env.REACT_APP_STORAGEBUCKET,
//   messagingSenderId: process.env.REACT_APP_MESSAGINGSENDERID,
//   appId: process.env.REACT_APP_APPID,
//   measurementId: process.env.REACT_APP_MEASUREMENTID,
// }

// init firebase backend
// initFirebaseBackend(firebaseConfig)

const App = (props) => {

  function getLayout() {
    let layoutCls = VerticalLayout;
    switch (props.layout.layoutType) {
      case "horizontal":
        layoutCls = HorizontalLayout;
        break;
      default:
        layoutCls = VerticalLayout;
        break;
    }
    return layoutCls;
  }

  const Layout = getLayout();
  return (
    <React.Fragment>
      <Routes>
        <Route
          path="/ops/login"
          element={
            <NonAuthLayout>
              <OpsLogin />
            </NonAuthLayout>
          }
        />
        <Route path="/ops" element={<OpsProtectedRoute />}>
          <Route element={<OpsLayout />}>
            <Route index element={<OpsDashboard />} />
            <Route path="chat" element={<ChatLogsPage />} />
            <Route path="voice" element={<VoiceLogsPage />} />
            <Route path="automation" element={<AutomationRunsPage />} />
            <Route path="leads" element={<LeadsPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="errors" element={<ErrorLogsPage />} />
            <Route path="usage" element={<UsageLogsPage />} />
            <Route path="costs" element={<CostsPage />} />
            <Route path="review" element={<ReviewQueuePage />} />
            <Route path="playground" element={<AiPlaygroundPage />} />
          </Route>
        </Route>
        <Route>
          {authRoutes.map((route, idx) => (
            <Route
              path={route.path}
              element={
                <NonAuthLayout>
                  {route.component}
                </NonAuthLayout>
              }
              key={idx}
              isAuthProtected={false}
              exact
            />
          ))}
        </Route>

        <Route>
          {userRoutes.map((route, idx) => (
            <Route
              path={route.path}
              element={
                <Layout><Authmiddleware>{route.component}</Authmiddleware></Layout>
              }
              key={idx}
              isAuthProtected={true}
              exact
            />
          ))}
        </Route>
      </Routes>
    </React.Fragment>
  );
};

App.propTypes = {
  layout: PropTypes.any
};

const mapStateToProps = state => {
  return {
    layout: state.Layout,
  };
};

export default connect(mapStateToProps, null)(App);
