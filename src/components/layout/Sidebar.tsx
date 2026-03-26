import { cn } from "@/lib/utils";
import SidebarMenuItem from "@/components/ui/sidebarMenuItem";
import menuItems from "@/constants/menuItems";
import { useNavigate } from "@tanstack/react-router";

export default function Sidebar({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const navigate = useNavigate();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-50 w-64 h-screen bg-zinc-950 border-r border-zinc-800 flex flex-col transition-transform duration-300",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        {/* User Section - centered */}
        <div className="flex flex-col items-center gap-3 px-4 py-8">
          <div className="w-10 h-10 rounded-full border border-zinc-700 bg-zinc-800 flex items-center justify-center">
            <span className="text-sm font-medium text-white">JD</span>
          </div>
          <span className="text-sm font-medium text-white">John Doe</span>
        </div>
        {/* Menu */}
        <nav className="flex flex-col gap-1 px-3">
          {menuItems.map((item) => (
            <SidebarMenuItem
              key={item.path}
              icon={item.icon}
              label={item.label}
              isActive={false}
              onClick={() => navigate({ to: item.path })}
            />
          ))}
        </nav>
      </aside>
    </>
  );
}
