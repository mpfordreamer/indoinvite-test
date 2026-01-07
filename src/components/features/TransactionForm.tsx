import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useWallets, useCategories, useCreateTransaction, useUpdateTransaction } from "@/hooks/useTransactions";
import { Transaction } from "@/types";

const transactionSchema = z.object({
    total: z.string().min(1, "Jumlah is required"), // Handle as string in input, parse to number
    date_transaction: z.string().min(1, "Tanggal is required"),
    description: z.string().min(1, "Deskripsi is required"),
    category_id: z.string().min(1, "Kategori is required"),
    wallet_id: z.string().min(1, "Pembayaran is required"),
    // Image is optional in edit, required in create? PRD doesn't specify required.
    image: z.any().optional(),
});

type TransactionFormValues = z.infer<typeof transactionSchema>;

interface TransactionFormProps {
    initialData?: Transaction | null;
    onSuccess: () => void;
}

const TransactionForm = ({ initialData, onSuccess }: TransactionFormProps) => {
    const { register, handleSubmit, formState: { errors }, reset, watch } = useForm<TransactionFormValues>({
        resolver: zodResolver(transactionSchema),
        defaultValues: {
            total: "",
            date_transaction: new Date().toISOString().split('T')[0],
            description: "",
            category_id: "",
            wallet_id: ""
        }
    });

    const { data: wallets } = useWallets();
    const { data: incomeCategories } = useCategories('income');
    const { data: expenseCategories } = useCategories('expense');

    const createMutation = useCreateTransaction();
    const updateMutation = useUpdateTransaction();

    // Reset form when initialData changes
    useEffect(() => {
        if (initialData) {
            reset({
                total: String(initialData.total),
                date_transaction: initialData.date_transaction.split('T')[0], // Ensure YYYY-MM-DD
                description: initialData.description,
                category_id: String(initialData.category_id),
                wallet_id: String(initialData.wallet_id),
            });
        } else {
            reset({
                total: "",
                date_transaction: new Date().toISOString().split('T')[0],
                description: "",
                category_id: "",
                wallet_id: ""
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [initialData?.id, reset]);

    const onSubmit = async (data: TransactionFormValues) => {
        const formData = new FormData();
        formData.append("total", data.total);
        formData.append("date_transaction", data.date_transaction);
        formData.append("description", data.description);
        formData.append("wallet_id", data.wallet_id);
        formData.append("category_id", data.category_id);
        formData.append("is_transfer", "false");

        // FileList from input
        if (data.image && data.image.length > 0) {
            formData.append("image", data.image[0]);
        }

        try {
            if (initialData) {
                await updateMutation.mutateAsync({ id: initialData.id, formData });
            } else {
                await createMutation.mutateAsync(formData);
            }
            onSuccess();
            reset();
        } catch (error) {
            console.error("Failed to save transaction", error);
            // Ideally show toast here
        }
    };

    const isLoading = createMutation.isPending || updateMutation.isPending;

    // Flatten categories for the dropdown
    const allCategories = [
        ...(incomeCategories?.data || []),
        ...(expenseCategories?.data || [])
    ];

    const selectClassName = "block h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="total">Jumlah (IDR)</Label>
                    <Input
                        id="total"
                        type="number"
                        placeholder="0"
                        {...register("total")}
                        className={errors.total ? "border-red-500" : ""}
                    />
                    {errors.total && <span className="text-xs text-red-500">{errors.total.message}</span>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="date">Tanggal</Label>
                    <Input
                        id="date"
                        type="date"
                        {...register("date_transaction")}
                        className={errors.date_transaction ? "border-red-500" : ""}
                    />
                    {errors.date_transaction && <span className="text-xs text-red-500">{errors.date_transaction.message}</span>}
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Deskripsi</Label>
                <Input
                    id="description"
                    placeholder="Contoh: Makan Siang, Gaji"
                    {...register("description")}
                    className={errors.description ? "border-red-500" : ""}
                />
                {errors.description && <span className="text-xs text-red-500">{errors.description.message}</span>}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="wallet">Pembayaran</Label>
                    <select
                        id="wallet"
                        {...register("wallet_id")}
                        className={`${selectClassName} ${errors.wallet_id ? "border-red-500" : ""}`}
                    >
                        <option value="" disabled>Pilih Wallet</option>
                        {wallets?.data?.map((w) => (
                            <option key={w.id} value={String(w.id)}>
                                {w.name}
                            </option>
                        ))}
                    </select>
                    {errors.wallet_id && <span className="text-xs text-red-500">{errors.wallet_id.message}</span>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="category">Kategori</Label>
                    <select
                        id="category"
                        {...register("category_id")}
                        className={`${selectClassName} ${errors.category_id ? "border-red-500" : ""}`}
                    >
                        <option value="" disabled>Pilih Kategori</option>
                        {allCategories.map((c) => (
                            <option key={c.id} value={String(c.id)}>
                                {c.name}
                            </option>
                        ))}
                    </select>
                    {errors.category_id && <span className="text-xs text-red-500">{errors.category_id.message}</span>}
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="image">Lampiran</Label>
                <Input
                    id="image"
                    type="file"
                    accept="image/*"
                    {...register("image")}
                />
            </div>

            <div className="flex justify-end pt-4">
                <Button type="submit" isLoading={isLoading} className="w-full">
                    {initialData ? "Simpan Perubahan" : "Tambah Transaksi"}
                </Button>
            </div>
        </form>
    );
};

export default TransactionForm;
