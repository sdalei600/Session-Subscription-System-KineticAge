import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaClipboardList,
  FaCalendarCheck,
  FaMoneyBillWave,
  FaChartBar,
} from "react-icons/fa";

export default function Sidebar() {
  const menu = [
    { name: "Dashboard", path: "/", icon: <FaHome /> },
    { name: "Clients", path: "/clients", icon: <FaUsers /> },
    { name: "Subscriptions", path: "/subscriptions", icon: <FaClipboardList /> },
    { name: "Sessions", path: "/sessions", icon: <FaCalendarCheck /> },
    { name: "Payments", path: "/payments", icon: <FaMoneyBillWave /> },
    { name: "Reports", path: "/reports", icon: <FaChartBar /> },
  ];

  return (
    <div className="w-64 h-screen bg-slate-900 text-white fixed left-0 top-0">
      <div className="text-2xl font-bold p-6 border-b border-slate-700">
        KineticAge
      </div>

      <div className="flex flex-col mt-4">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-6 py-4 hover:bg-slate-700 ${
                isActive ? "bg-blue-600" : ""
              }`
            }
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
}