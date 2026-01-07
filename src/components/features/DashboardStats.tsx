import { Transaction } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";

interface DashboardStatsProps {
    transactions: Transaction[];
    isLoading: boolean;
}

const DashboardStats = ({ transactions, isLoading }: DashboardStatsProps) => {
    if (isLoading) {
        return (
            <div className="grid gap-4 md:grid-cols-3">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="h-32 rounded-xl bg-slate-200 animate-pulse" />
                ))}
            </div>
        );
    }

    const totalTransactions = transactions.length;

    const totalIncome = transactions
        .filter((t) => {
            const idStr = String(t.category_id);
            if (idStr === '101') return true; // Force Income
            if (idStr === '201') return false; // Force NOT Income (Expense)
            return t.category?.type === "income";
        })
        .reduce((acc, t) => acc + Number(t.total), 0);

    const totalExpense = transactions
        .filter((t) => {
            const idStr = String(t.category_id);
            if (idStr === '201') return true; // Force Expense
            if (idStr === '101') return false; // Force NOT Expense (Income)
            return t.category?.type === "expense";
        })
        .reduce((acc, t) => acc + Number(t.total), 0);

    return (
        <div className="grid gap-4 md:grid-cols-3">
            <Card className="bg-[#FFFFFF] dark:bg-[#FFFFFF] shadow-[0_0_0_1px_#E2E8F0,0_8px_30px_rgba(0,0,0,0.04)] border-0 rounded-xl">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-slate-500">Total Transaksi</CardTitle>
                    <Wallet className="h-4 w-4 text-slate-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-slate-900">{totalTransactions}</div>
                    <p className="text-xs text-slate-500">Item tercatat</p>
                </CardContent>
            </Card>
            <Card className="bg-[#FFFFFF] dark:bg-[#FFFFFF] shadow-[0_0_0_1px_#E2E8F0,0_8px_30px_rgba(0,0,0,0.04)] border-0 rounded-xl">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-slate-500">Total Pemasukan</CardTitle>
                    <ArrowUpRight className="h-4 w-4 text-emerald-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-emerald-600">
                        {formatCurrency(totalIncome)}
                    </div>
                    <p className="text-xs text-slate-500">Pemasukan</p>
                </CardContent>
            </Card>
            <Card className="bg-[#FFFFFF] dark:bg-[#FFFFFF] shadow-[0_0_0_1px_#E2E8F0,0_8px_30px_rgba(0,0,0,0.04)] border-0 rounded-xl">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-slate-500">Total Pengeluaran</CardTitle>
                    <ArrowDownLeft className="h-4 w-4 text-red-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-red-600">
                        {formatCurrency(totalExpense)}
                    </div>
                    <p className="text-xs text-slate-500">Pengeluaran</p>
                </CardContent>
            </Card>
        </div>
    );
};

export default DashboardStats;
