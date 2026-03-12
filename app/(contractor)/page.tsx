"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Card, Badge, Tabs } from "@/components/ui";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { useJobs } from "@/context/JobContext";
import { Plus, ArrowUpRight, X, TrendingUp, ChevronRight } from "lucide-react";
import type { Job } from "@/types";
import jobsData from "@/data/jobs.json";
import { formatCurrency } from "@/lib/pricing";

const statusTabs = [
  { id: "all", label: "All" },
  { id: "proposal_draft", label: "Draft" },
  { id: "proposal_sent", label: "Sent" },
  { id: "proposal_viewed", label: "Viewed" },
  { id: "accepted", label: "Accepted" },
  { id: "declined", label: "Declined" },
];

const statusBadgeMap: Record<string, { color: "gray" | "brand" | "blue-light" | "success" | "error" | "warning"; label: string }> = {
  draft: { color: "gray", label: "Draft" },
  payment_pending: { color: "gray", label: "Payment Pending" },
  report_ready: { color: "gray", label: "Report Ready" },
  proposal_draft: { color: "gray", label: "Draft" },
  proposal_sent: { color: "brand", label: "Sent" },
  proposal_viewed: { color: "blue-light", label: "Viewed" },
  accepted: { color: "success", label: "Accepted" },
  declined: { color: "error", label: "Declined" },
  expired: { color: "warning", label: "Expired" },
  premium_upgrade: { color: "success", label: "Premium" },
  materials_ordered: { color: "success", label: "Ordered" },
  delivered: { color: "success", label: "Delivered" },
};

function formatDate(dateString?: string) {
  if (!dateString) return "—";
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export default function DashboardPage() {
  const router = useRouter();
  const { state, dispatch } = useJobs();
  const [activeTab, setActiveTab] = useState("all");
  const [showNotification, setShowNotification] = useState(true);

  useEffect(() => {
    if (state.jobs.length === 0) {
      dispatch({ type: "SET_JOBS", payload: jobsData as Job[] });
    }
  }, [state.jobs.length, dispatch]);

  const filteredJobs =
    activeTab === "all"
      ? state.jobs
      : state.jobs.filter((job) => job.status === activeTab);

  const stats = {
    total: state.jobs.length,
    sent: state.jobs.filter((j) => ["proposal_sent", "proposal_viewed", "accepted", "declined", "expired"].includes(j.status)).length,
    accepted: state.jobs.filter((j) => ["accepted", "premium_upgrade", "materials_ordered", "delivered"].includes(j.status)).length,
    totalValue: state.jobs
      .filter((j) => ["accepted", "premium_upgrade", "materials_ordered", "delivered"].includes(j.status))
      .length * 14500,
  };

  const tabsWithCounts = statusTabs.map((tab) => ({
    ...tab,
    count:
      tab.id === "all"
        ? state.jobs.length
        : state.jobs.filter((j) => j.status === tab.id).length,
  }));

  return (
    <div>
      {/* MobileHeader with icon-only New Proposal button */}
      <MobileHeader
        title="Dashboard"
        actions={
          <Button
            variant="primary"
            size="sm"
            iconOnly
            onClick={() => router.push("/new-proposal")}
          >
            <Plus className="w-4 h-4" />
          </Button>
        }
      />

      <div className="px-4 py-4">
        {/* Notification Banner */}
        {showNotification && (
          <div className="mb-4 bg-success-50 border border-success-200 border-l-4 border-l-success-500 rounded-xl p-3 flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-success-100 flex items-center justify-center shrink-0 mt-0.5">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                <path d="M13.3 4.7L6.3 11.7L2.7 8.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-success-600" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-fg-primary">
                Sarah Johnson accepted your proposal!
              </p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  router.push("/job/job-001");
                }}
                className="text-[13px] font-semibold text-success-600 mt-1.5 inline-flex items-center gap-1"
              >
                View details
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowNotification(false);
              }}
              className="text-fg-quaternary p-1 rounded-md active:bg-black/5 min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 2x2 Stat Cards Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {[
            { label: "Total Proposals", value: stats.total, trend: "+3", sub: "this month" },
            { label: "Sent This Month", value: stats.sent, trend: "+2", sub: "vs last month" },
            { label: "Accepted", value: stats.accepted, trend: null, sub: "68% win rate" },
            { label: "Total Value Won", value: formatCurrency(stats.totalValue), trend: "+12%", sub: "pipeline value" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-bg-primary rounded-xl border border-border-secondary shadow-sm p-3.5"
            >
              <p className="text-[11px] text-fg-tertiary font-medium mb-1.5">{stat.label}</p>
              <div className="flex items-baseline gap-1.5">
                <p className="text-[24px] font-extrabold text-fg-primary tracking-tight leading-none">
                  {stat.value}
                </p>
                {stat.trend && (
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-success-600 bg-success-50 px-1.5 py-px rounded-full">
                    <TrendingUp className="w-2.5 h-2.5" />
                    {stat.trend}
                  </span>
                )}
              </div>
              <p className="text-[10px] text-fg-quaternary mt-1.5">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Recent Jobs Card with Tabs + Job Cards */}
        <Card padding="none">
          <div className="px-4 pt-4 pb-0 flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-fg-primary tracking-tight">Recent Jobs</h2>
            <button className="text-[13px] text-fg-brand-primary font-semibold inline-flex items-center gap-1">
              View all
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="px-4 pt-3 pb-0">
            <Tabs
              tabs={tabsWithCounts}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>

          {/* Job Card List */}
          <div className="divide-y divide-border-secondary">
            {filteredJobs.map((job) => {
              const badge = statusBadgeMap[job.status] || {
                color: "gray" as const,
                label: job.status,
              };
              const isClickable = ["accepted", "premium_upgrade", "materials_ordered", "delivered"].includes(job.status);

              return (
                <div
                  key={job.id}
                  className="px-4 py-3.5 flex items-center gap-3 active:bg-bg-tertiary transition-colors cursor-pointer"
                  onClick={() => {
                    if (isClickable) {
                      router.push(`/job/${job.id}`);
                    }
                  }}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <p className="text-sm font-medium text-fg-primary truncate">
                        {job.address.street}
                      </p>
                      <Badge color={badge.color} dot size="sm">
                        {badge.label}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-[13px] text-fg-tertiary truncate">
                        {job.homeowner.name}
                      </p>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[12px] text-fg-quaternary">
                          {formatDate(job.sentAt || job.createdAt)}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-fg-quaternary" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            {filteredJobs.length === 0 && (
              <div className="px-4 py-12 text-center text-fg-tertiary text-sm">
                No proposals in this status.
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
