import DashboardLayout from "../DashboardLayout.jsx";
import { OwnerPage } from "../../components/owner.jsx";

const links = [
  ["overview", "Overview", "grid"],
  ["properties", "Properties", "building"],
  ["units", "Units", "home"],
  ["leases", "Leases", "file"],
  ["payments", "Payments", "wallet"],
  ["maintenance", "Maintenance", "tool"],
  ["tenants", "Tenants", "users"],
  ["reports", "Reports", "chart"],
  ["documents", "Document vault", "folder"],
  ["profile", "Profile", "users"],
];

export default function OwnerDashboard() {
  return (
    <DashboardLayout
      role="owner"
      Component={OwnerPage}
      links={links}
      prefix="owner"
      workspace="OWNER WORKSPACE"
    />
  );
}
