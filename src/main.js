import "./styles.css";
import {
  renderAppShell,
  renderDashboardPage,
  renderLearnPage,
  renderWatchlistPage,
} from "./app";

const appRoot = document.querySelector("#app");

const routes = {
  "/": renderDashboardPage,
  "/dashboard": renderDashboardPage,
  "/watchlist": renderWatchlistPage,
  "/learn": renderLearnPage,
};

const navigateTo = (path) => {
  window.history.pushState({}, "", path);
  renderRoute();
};

function renderRoute() {
  const pathname = window.location.pathname;
  const pageRenderer = routes[pathname] || renderDashboardPage;
  const navPath = routes[pathname] ? pathname : "/dashboard";

  renderAppShell(appRoot, navPath);
  const pageContainer = document.querySelector("#page-content");
  pageRenderer(pageContainer);
}

document.addEventListener("click", (event) => {
  const routeLink = event.target.closest("[data-route]");
  if (!routeLink) {
    return;
  }

  event.preventDefault();
  const href = routeLink.getAttribute("href");
  if (href) {
    navigateTo(href);
  }
});

window.addEventListener("popstate", renderRoute);
renderRoute();
