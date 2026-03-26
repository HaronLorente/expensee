import { cn } from "@/lib/utils";
import { type LucideIcon } from "lucide-react";

interface SidebarMenuItemProps {
  icon: LucideIcon;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const SidebarMenuItem = ({
  icon: Icon,
  label,
  isActive,
  onClick,
}: SidebarMenuItemProps) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-sm font-medium transition-colors text-left cursor-pointer",
      isActive
        ? "bg-zinc-900 text-white"
        : "text-zinc-500 hover:text-white hover:bg-zinc-900/50",
    )}
  >
    <Icon className="w-5 h-5" />
    {label}
  </button>
);

export default SidebarMenuItem;
