"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AccountWidget } from "@/components/sidebar-left/AccountWidget";
import { RegimeWidget } from "@/components/sidebar-left/RegimeWidget";
import { AIAdvisorWidget } from "@/components/sidebar-left/AIAdvisorWidget";
import { TabsContainer } from "@/components/center/TabsContainer";
import { PositionsBar } from "@/components/center/PositionsBar";
import { ControlsPanel } from "@/components/sidebar-right/ControlsPanel";
import { CommandTabs } from "@/components/sidebar-right/CommandTabs";
import { SystemWidget } from "@/components/sidebar-right/SystemWidget";

export default function Dashboard() {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header />

      <div className="flex-1 grid grid-cols-1 xl:grid-cols-[280px_1fr_280px] gap-2 p-2 min-h-0 overflow-hidden">
        {/* Left Sidebar */}
        <aside className="flex-col gap-2 overflow-y-auto hidden xl:flex">
          <AccountWidget />
          <RegimeWidget />
          <AIAdvisorWidget />
        </aside>

        {/* Center Column */}
        <main className="flex flex-col min-h-0 overflow-hidden bg-bg-card border border-border rounded-md">
          <div className="flex-1 min-h-0 overflow-hidden">
            <TabsContainer />
          </div>
          <PositionsBar />
        </main>

        {/* Right Sidebar */}
        <aside className="flex-col gap-2 overflow-y-auto hidden xl:flex">
          <ControlsPanel />
          <CommandTabs />
          <SystemWidget />
        </aside>
      </div>

      <Footer />
    </div>
  );
}
