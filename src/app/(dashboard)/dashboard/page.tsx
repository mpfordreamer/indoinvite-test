"use client";

import AppShell from "@/components/layout/AppShell";
import DashboardStats from "@/components/features/DashboardStats";
import { useTransactions } from "@/hooks/useTransactions";

export default function DashboardPage() {
    const { data: transactionData, isLoading } = useTransactions();
    const transactions = transactionData?.data || [];

    return (
        <AppShell title="Dashboard">
            <div className="space-y-8">
                <section>
                    <h2 className="text-lg font-semibold text-slate-900 mb-4">Ringkasan</h2>
                    <DashboardStats transactions={transactions} isLoading={isLoading} />
                </section>
            </div>
        </AppShell>
    );
}
