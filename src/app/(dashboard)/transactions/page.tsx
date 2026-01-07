"use client";

import { useState } from "react";
import AppShell from "@/components/layout/AppShell";
import TransactionTable from "@/components/features/TransactionTable";
import TransactionForm from "@/components/features/TransactionForm";
import Modal from "@/components/ui/modal";
import DeleteConfirmationModal from "@/components/features/DeleteConfirmationModal";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useTransactions, useDeleteTransaction } from "@/hooks/useTransactions";
import { Transaction } from "@/types";
import { toast } from "sonner";

export default function TransactionsPage() {
    const { data: transactionData, isLoading } = useTransactions();
    const deleteMutation = useDeleteTransaction();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [transactionToDelete, setTransactionToDelete] = useState<number | null>(null);

    const transactions = transactionData?.data || [];

    const handleAdd = () => {
        setEditingTransaction(null);
        setIsModalOpen(true);
    };

    const handleEdit = (transaction: Transaction) => {
        setEditingTransaction(transaction);
        setIsModalOpen(true);
    };

    const handleDeleteClick = (id: number) => {
        setTransactionToDelete(id);
        setIsDeleteModalOpen(true);
    };

    const handleConfirmDelete = async () => {
        if (transactionToDelete !== null) {
            try {
                await deleteMutation.mutateAsync(transactionToDelete);
                toast.success("Transaksi berhasil dihapus");
                setIsDeleteModalOpen(false);
                setTransactionToDelete(null);
            } catch (error) {
                toast.error("Gagal menghapus transaksi");
                console.error(error);
            }
        }
    };

    const handleSuccess = () => {
        setIsModalOpen(false);
        toast.success(editingTransaction ? "Transaksi diperbarui" : "Transaksi berhasil dibuat");
    };

    return (
        <AppShell title="Transaksi">
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-slate-900">Semua Transaksi</h2>
                        <p className="text-sm text-slate-500">Kelola pemasukan dan pengeluaran Anda</p>
                    </div>
                    <Button onClick={handleAdd}>
                        <Plus className="mr-2 h-4 w-4" />
                        Tambah Transaksi
                    </Button>
                </div>

                <TransactionTable
                    transactions={transactions}
                    isLoading={isLoading}
                    onEdit={handleEdit}
                    onDelete={handleDeleteClick}
                />

                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title={editingTransaction ? "Edit Transaksi" : "Transaksi Baru"}
                >
                    <TransactionForm
                        initialData={editingTransaction}
                        onSuccess={handleSuccess}
                    />
                </Modal>

                <DeleteConfirmationModal
                    isOpen={isDeleteModalOpen}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={handleConfirmDelete}
                    isLoading={deleteMutation.isPending}
                />
            </div>
        </AppShell>
    );
}
