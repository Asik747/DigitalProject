import { Link } from "react-router-dom";
import {
  House,
  ChartColumn,
  Settings,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
  <div className="logo-icon"></div>

  <div className="logo-text">
    <span className="white">Digital</span>
    <span className="blue">Projects</span>
  </div>
</div>

      <nav>
        <Link to="/">
          <House size={20} />
          <span>Главная</span>
        </Link>

        <Link to="/analytics">
          <ChartColumn size={20} />
          <span>Аналитика</span>
        </Link>

        <Link to="/settings">
          <Settings size={20} />
          <span>Настройки</span>
        </Link>
      </nav>
    </aside>
  );
}

export default Sidebar;