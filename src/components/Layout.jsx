import Sidebar from "./Sidebar";
import Content from "./Content";
import "./Layout.css";

function Layout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <Content />
    </div>
  );
}

export default Layout;
