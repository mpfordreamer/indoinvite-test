import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { transactionService } from "@/services/transactions";
import { Transaction, Wallet, Category } from "@/types";

export const useTransactions = () => {
    return useQuery({
        queryKey: ["transactions"],
        queryFn: transactionService.getTransactions,
        staleTime: 2 * 60 * 1000,
        gcTime: 30 * 60 * 1000,
        refetchOnWindowFocus: false,
    });
};

export const useWallets = () => {
    return useQuery({
        queryKey: ["wallets"],
        queryFn: transactionService.getWallets,
        staleTime: 10 * 60 * 1000,
        gcTime: 60 * 60 * 1000,
        refetchOnWindowFocus: false,
    });
};

export const useCategories = (type: 'income' | 'expense') => {
    return useQuery({
        queryKey: ["categories", type],
        queryFn: () => transactionService.getCategories(type),
        staleTime: 10 * 60 * 1000, // 10 minutes - categories rarely change
        gcTime: 60 * 60 * 1000, // 1 hour
        refetchOnWindowFocus: false,
    });
};

export const useCreateTransaction = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: transactionService.createTransaction,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["transactions"] });
        },
    });
};

export const useUpdateTransaction = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, formData }: { id: number; formData: FormData }) =>
            transactionService.updateTransaction(id, formData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["transactions"] });
        },
    });
};

export const useDeleteTransaction = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: transactionService.deleteTransaction,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["transactions"] });
        },
    });
};
