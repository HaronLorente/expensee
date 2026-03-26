import { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "@/components/layout/Sidebar";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

export function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-zinc-950">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        {/* Mobile Header with Hamburger */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-zinc-400 hover:text-white"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
        {/* Page Title */}
        <h1 className="text-2xl font-semibold text-white mb-6">Dashboard</h1>
        {/* Dashboard Content */}
        <div className="grid gap-4">
          <Card className="p-6 border border-zinc-800/30 bg-transparent">
            <CardHeader>
              <CardTitle className="text-white">Welcome back, John!</CardTitle>
              <CardDescription className="text-zinc-400">
                Here's an overview of your finances.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-zinc-400">Dashboard content coming soon...</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
