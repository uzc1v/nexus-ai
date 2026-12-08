"use client";

import { useEffect, useState } from "react";
import { Users, MessageSquare, Activity, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminPage() {
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/admin/stats");
        if (res.status === 403) {
          setError("Access denied. Admin only.");
          return;
        }
        if (res.ok) {
          const data = await res.json();
          setStats(data.stats);
          setUsers(data.users || []);
        }
      } catch {
        setError("Failed to load admin data");
      }
    }
    load();
  }, []);

  if (error) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <Card>
          <CardContent className="p-8 text-center">
            <AlertTriangle className="mx-auto h-10 w-10 text-red-500" />
            <p className="mt-3 text-sm text-[#737373]">{error}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div>
        <h1 className="text-2xl font-bold text-[#171717] dark:text-white">Admin Panel</h1>
        <p className="mt-1 text-sm text-[#737373]">Platform overview and management</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Users", value: stats?.users ?? "—", icon: Users, color: "text-blue-600 bg-blue-50 dark:bg-blue-950" },
          { label: "Conversations", value: stats?.conversations ?? "—", icon: MessageSquare, color: "text-green-600 bg-green-50 dark:bg-green-950" },
          { label: "AI Requests", value: stats?.usage ?? "—", icon: Activity, color: "text-purple-600 bg-purple-50 dark:bg-purple-950" },
          { label: "Documents", value: stats?.documents ?? "—", icon: AlertTriangle, color: "text-orange-600 bg-orange-50 dark:bg-orange-950" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="flex items-center gap-4 p-5">
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.color}`}>
                <s.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-[#737373]">{s.label}</p>
                <p className="text-2xl font-bold text-[#171717] dark:text-white">{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] text-left dark:border-neutral-800">
                  <th className="pb-3 font-medium text-[#737373]">Name</th>
                  <th className="pb-3 font-medium text-[#737373]">Email</th>
                  <th className="pb-3 font-medium text-[#737373]">Plan</th>
                  <th className="pb-3 font-medium text-[#737373]">Role</th>
                  <th className="pb-3 font-medium text-[#737373]">Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-[#E5E7EB]/50 dark:border-neutral-800">
                    <td className="py-3 text-[#171717] dark:text-white">{u.name}</td>
                    <td className="py-3 text-[#737373]">{u.email}</td>
                    <td className="py-3">{u.plan}</td>
                    <td className="py-3">{u.role}</td>
                    <td className="py-3 text-[#737373]">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
