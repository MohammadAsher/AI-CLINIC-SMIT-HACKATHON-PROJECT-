import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, Users, CalendarDays, FileText, Brain,
  CreditCard, X, Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const roleLinks = {
  admin: [
    { to: "/dashboard/admin", label: "Dashboard", icon: LayoutDashboard },
    { to: "/patients", label: "Patients", icon: Users },
    { to: "/appointments", label: "Appointments", icon: CalendarDays },
    { to: "/prescriptions/create", label: "Prescriptions", icon: FileText },
    { to: "/ai-diagnosis", label: "AI Diagnosis", icon: Brain },
    { to: "/subscription", label: "Subscription", icon: CreditCard },
  ],
  doctor: [
    { to: "/dashboard/doctor", label: "Dashboard", icon: LayoutDashboard },
    { to: "/patients", label: "Patients", icon: Users },
    { to: "/appointments", label: "Appointments", icon: CalendarDays },
    { to: "/prescriptions/create", label: "Prescriptions", icon: FileText },
    { to: "/ai-diagnosis", label: "AI Diagnosis", icon: Brain },
  ],
  receptionist: [
    { to: "/dashboard/receptionist", label: "Dashboard", icon: LayoutDashboard },
    { to: "/patients", label: "Patients", icon: Users },
    { to: "/appointments", label: "Appointments", icon: CalendarDays },
  ],
  patient: [
    { to: "/dashboard/patient", label: "Dashboard", icon: LayoutDashboard },
    { to: "/appointments", label: "My Appointments", icon: CalendarDays },
  ],
};

const AppSidebar = ({ open, onClose }: SidebarProps) => {
  const { user } = useAuth();
  const location = useLocation();
  const links = roleLinks[user?.role || "patient"];

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden" onClick={onClose} />
      )}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-full w-64 border-r bg-sidebar flex flex-col transition-transform duration-300 lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between border-b px-6 py-5">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg medical-gradient">
              <Activity className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">HealDesk</span>
          </Link>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {links.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent"
                )}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t p-4">
          <div className="rounded-lg bg-secondary p-3 text-center text-xs text-muted-foreground">
            <p className="font-medium text-secondary-foreground">{user?.role?.toUpperCase()} Access</p>
            <p className="mt-0.5">HealDesk</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default AppSidebar;
