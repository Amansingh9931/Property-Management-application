import DashboardLayout from "../DashboardLayout.jsx";
import { AdminPage } from "../../components/admin.jsx";
import { adminNav } from "../../components/data.js";

const links = [
  ...adminNav.map(([id, label, icon]) => [
    id.replace(/^admin-/, ""),
    label,
    icon,
  ]),
];

export default function AdminDashboard() {
  return (
    <DashboardLayout
      role="admin"
      Component={AdminPage}
      links={links}
      prefix="admin"
      workspace="PLATFORM ADMINISTRATION"
    />
  );
}
