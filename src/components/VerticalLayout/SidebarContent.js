import PropTypes from "prop-types";
import React, { useCallback, useEffect, useRef } from "react";

// //Import Scrollbar
import SimpleBar from "simplebar-react";

// MetisMenu
import MetisMenu from "metismenujs";

//WithRouter
import withRouter from "../Common/withRouter";

import { Link, useLocation } from "react-router-dom";

//i18n
import { withTranslation } from "react-i18next";

const SidebarContent = props => {

  const location = useLocation();

  const ref = useRef();
  const path = location.pathname;
  const activateParentDropdown = useCallback((item) => {
    // console.log("item", item);
    item.classList.add("active");
    const parent = item.parentElement;
    // console.log("parent", parent);
    const parent2El = parent.childNodes[1];

    if (parent2El && parent2El.id !== "side-menu") {
      parent2El.classList.add("mm-show");
    }

    if (parent) {
      parent.classList.add("mm-active");
      const parent2 = parent.parentElement;

      if (parent2) {
        parent2.classList.add("mm-show"); // ul tag

        const parent3 = parent2.parentElement; // li tag

        if (parent3) {
          parent3.classList.add("mm-active"); // li
          parent3.childNodes[0].classList.add("mm-active"); //a
          const parent4 = parent3.parentElement; // ul
          if (parent4) {
            parent4.classList.add("mm-show"); // ul
            const parent5 = parent4.parentElement;
            if (parent5) {
              parent5.classList.add("mm-show"); // li
              parent5.childNodes[0].classList.add("mm-active"); // a tag
            }
          }
        }
      }
      scrollElement(item);
      return false;
    }
    scrollElement(item);
    return false;
  }, []);

  const removeActivation = (items) => {
    for (var i = 0; i < items.length; ++i) {
      var item = items[i];
      const parent = items[i].parentElement;

      if (item && item.classList.contains("active")) {
        item.classList.remove("active");
      }
      if (parent) {
        const parent2El =
          parent.childNodes && parent.childNodes.lenght && parent.childNodes[1]
            ? parent.childNodes[1]
            : null;
        if (parent2El && parent2El.id !== "side-menu") {
          parent2El.classList.remove("mm-show");
        }

        parent.classList.remove("mm-active");
        const parent2 = parent.parentElement;

        if (parent2) {
          parent2.classList.remove("mm-show");

          const parent3 = parent2.parentElement;
          if (parent3) {
            parent3.classList.remove("mm-active"); // li
            parent3.childNodes[0].classList.remove("mm-active");

            const parent4 = parent3.parentElement; // ul
            if (parent4) {
              parent4.classList.remove("mm-show"); // ul
              const parent5 = parent4.parentElement;
              if (parent5) {
                parent5.classList.remove("mm-show"); // li
                parent5.childNodes[0].classList.remove("mm-active"); // a tag
              }
            }
          }
        }
      }
    }
  };

  const activeMenu = useCallback(() => {
    const pathName = window.location.pathname;
    const fullPath = pathName;
    let matchingMenuItem = null;
    const ul = document.getElementById("side-menu");
    const items = ul.getElementsByTagName("a");
    removeActivation(items);

    for (let i = 0; i < items.length; ++i) {
      if (fullPath === items[i].pathname) {
        matchingMenuItem = items[i];
        break;
      }
    }
    if (matchingMenuItem) {
      activateParentDropdown(matchingMenuItem);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activateParentDropdown, path]);

  useEffect(() => {
    ref.current.recalculate();
  }, []);

  useEffect(() => {
    new MetisMenu("#side-menu");
    activeMenu();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    activeMenu();
  }, [activeMenu]);

  const scrollElement = (item) => {
    if (item) {
      const currentPosition = item.offsetTop;
      if (currentPosition > window.innerHeight) {
        ref.current.getScrollElement().scrollTop = currentPosition - 300;
      }
    }
  };

  return (
    <React.Fragment>
      <SimpleBar style={{ maxHeight: "100%" }} ref={ref}>
        <div id="sidebar-menu">
          <ul className="metismenu list-unstyled" id="side-menu">
            <li className="menu-title">{props.t("Menu")} </li>
            <li>
              <Link to="/#" className="has-arrow"> <i className='bx bxs-dashboard'></i><span>{props.t("Dashboard")}</span></Link>
              <ul className="sub-menu">
                <li><Link to="/dashboard">{props.t("Ecommerce")}</Link></li>
                <li><Link to="/dashboard-crypto">{props.t("Crypto")}</Link></li>
              </ul>
            </li>

            <li className="menu-title mt-3">More</li>

            <li>
              <Link to="/#" className="has-arrow waves-effect">
                <i className='bx bxs-grid'></i>
                <span>{props.t("Apps")}</span>
              </Link>
              <ul className="sub-menu">
                <li><Link to="/calendar"><span>{props.t("Calendar")}</span></Link></li>
                <li><Link to="/chat"><span>{props.t("Chat")}</span></Link></li>
                <li><Link to="/#" className="has-arrow"><span>{props.t("Email")}</span></Link>
                  <ul className="sub-menu">
                    <li><Link to="/email-inbox">{props.t("Inbox")}</Link></li>
                    <li><Link to="/email-read">{props.t("Read Email")}</Link></li>
                  </ul>
                </li>
              </ul>
            </li>

            <li>
              <Link to="/#" className="waves-effect">
                <span className="badge rounded-pill bg-success float-end">9</span>
                <i className='bx bx-user-circle' ></i>
                <span>{props.t("Authentication")}</span>
              </Link>
              <ul className="sub-menu">
                <li><Link to="/pages-login">{props.t("Login")}</Link></li>
                <li><Link to="/pages-register">{props.t("Register")}</Link></li>
                <li><Link to="/pages-recoverpw">{props.t("Recover Password")}</Link></li>
                <li><Link to="/pages-lock-screen">{props.t("Lock Screen")}</Link></li>
                <li><Link to="/pages-confirm-mail">{props.t("Confirm Mail")}</Link></li>
                <li><Link to="/pages-email-verification">{props.t("Email Verification")}</Link></li>
                <li><Link to="/pages-two-step-verification">{props.t("Two Step Verification")}</Link></li>
              </ul>
            </li>

            <li>
              <Link to="/#" className="has-arrow waves-effect">
                <i className='bx bx-file'></i>
                <span>{props.t("Pages")}</span>
              </Link>
              <ul className="sub-menu">
                <li><Link to="/pages-starter">{props.t("Starter Page")}</Link></li>
                <li><Link to="/pages-preloader">{props.t("Preloader")}</Link></li>
                <li><Link to="/pages-profile">{props.t("Profile")}</Link></li>
                <li><Link to="/pages-team">{props.t("Team")}</Link></li>
                <li><Link to="/pages-gallery">{props.t("Gallery")}</Link></li>
                <li><Link to="/pages-invoice">{props.t("Invoice")}</Link></li>
                <li><Link to="/pages-maintenance">{props.t("Maintenance")}</Link></li>
                <li><Link to="/pages-comingsoon">{props.t("Coming Soon")}</Link></li>
                <li><Link to="/pages-timeline">{props.t("Timeline")}</Link></li>
                <li><Link to="/pages-pricing">{props.t("Pricing")}</Link></li>
                <li><Link to="/pages-404">{props.t("Error 404")}</Link></li>
                <li><Link to="/pages-500">{props.t("Error 500")}</Link></li>
              </ul>
            </li>

            <li className="menu-title mt-3" key="t-adminkit">{props.t("Admin Kit")}</li>

            <li>
              <Link to="/ui-components" className="waves-effect">
                <i className='bx bx-briefcase'></i>
                <span key="t-ui-elements">{props.t("UI Elements")}</span>
              </Link>
            </li>

            <li>
              <Link to="/#" className="has-arrow waves-effect">
                <i className='bx bxs-cube-alt'></i>
                <span>{props.t("Advanced Kit")}</span>
              </Link>
              <ul className="sub-menu">
                <li><Link to="/advanced-rangeslider">{props.t("Range Slider")}</Link></li>
                <li><Link to="/advanced-notifications">{props.t("Notifications")}</Link></li>
                <li><Link to="/advanced-carousel">{props.t("Carousel")}</Link></li>
              </ul>
            </li>

            <li>
              <Link to="/typography" className="waves-effect">
                <i className='bx bx-text'></i>
                <span>{props.t("Typography")}</span>
              </Link>
            </li>

            <li>
              <Link to="/#" className="waves-effect">
                <i className='bx bxs-magic-wand' ></i>
                <span className="badge rounded-pill bg-danger float-end">2</span>
                <span>{props.t("Forms")}</span>
              </Link>
              <ul className="sub-menu">
                <li><Link to="/form-elements">{props.t("Form Elements")}</Link></li>
                <li><Link to="/form-advanced">{props.t("Form Advanced")}</Link></li>
              </ul>
            </li>

            <li>
              <Link to="/#" className="has-arrow waves-effect">
                <i className='bx bx-table' ></i>
                <span>{props.t("Tables")}</span>
              </Link>
              <ul className="sub-menu">
                <li><Link to="/tables-basic">{props.t("Basic Tables")}</Link></li>
                <li><Link to="/tables-datatable">{props.t("Data Tables")}</Link></li>
              </ul>
            </li>

            <li>
              <Link to="/charts" className="waves-effect">
                <i className='bx bx-doughnut-chart' ></i>
                <span key="t-charts">{props.t("Charts")}</span>
              </Link>
            </li>

            <li>
              <Link to="/#" className="has-arrow waves-effect">
                <i className='bx bx-layer' ></i>
                <span key="t-icons">{props.t("Icons")}</span>
              </Link>
              <ul className="sub-menu">
                <li><Link to="/icons-boxicons">{props.t("Boxicons")}</Link></li>
                <li><Link to="/icons-materialdesign">{props.t("Material Design")}</Link></li>
                <li><Link to="/icons-dripicons">{props.t("Dripicons")}</Link></li>
                <li><Link to="/icons-fontawesome">{props.t("Font Awesome 5")}</Link></li>
              </ul>
            </li>

            <li>
              <Link to="/maps" className="waves-effect">
                <i className='bx bx-map'></i>
                <span key="t-maps">{props.t("Maps")}</span>
              </Link>
            </li>

            <li>
              <Link to="/#" className="has-arrow ">
                <i className="bx bx-share-alt"></i>
                <span>{props.t("Multi Level")}</span>
              </Link>
              <ul className="sub-menu">
                <li>
                  <Link to="/#">{props.t("Level 1.1")}</Link>
                </li>
                <li>
                  <Link to="/#" className="has-arrow">
                    {props.t("Level 1.2")}
                  </Link>
                  <ul className="sub-menu">
                    <li>
                      <Link to="/#">{props.t("Level 2.1")}</Link>
                    </li>
                    <li>
                      <Link to="/#">{props.t("Level 2.2")}</Link>
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </SimpleBar>
    </React.Fragment>
  );
};

SidebarContent.propTypes = {
  location: PropTypes.any,
  t: PropTypes.any,
};

export default withTranslation()(withRouter(SidebarContent));
