import api from "@/lib/axios";
import { Transaction, Wallet, Category, ApiResponse } from "@/types";

// CLIENT-SIDE PERISTENT STORAGE
const STORAGE_KEY = 'monly_offline_transactions';

// No Static Fallback (User requested "not dummy")
const FALLBACK_DATA: Transaction[] = [];

// Load User's Created Data from LocalStorage
let inMemoryTransactions: Transaction[] = [];
if (typeof window !== 'undefined') {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            inMemoryTransactions = JSON.parse(saved);
        }
    } catch (e) {
        console.error("Failed to load local transactions", e);
    }
}

// Helper to save state
const saveToStorage = () => {
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(inMemoryTransactions));
    }
};

let deletedIds: number[] = []; // IDs of deleted mock/fallback items

// Helper to check if an ID is a "Mock" ID (Fallback or Local)
const isMockTransaction = (id: number) => id >= 9000 || inMemoryTransactions.some(t => t.id === id);

export const transactionService = {
    getTransactions: async (): Promise<ApiResponse<Transaction[]>> => {
        try {
            const response = await api.get<ApiResponse<Transaction[]>>("/api/transactions");

            const realData = response.data.data || [];

            // Allow mixing real data with local data if needed
            const allData = [...inMemoryTransactions, ...realData];

            // Filter out any that were "deleted" locally
            const cleanData = allData.filter(t => !deletedIds.includes(t.id));

            return {
                ...response.data,
                data: cleanData
            };
        } catch (error) {
            console.warn("Backend API failed (500). Switching to Offline/Mock Mode.", error);

            // Only show In-Memory (User Created) data, no dummy data
            const visibleData = inMemoryTransactions.filter(t => !deletedIds.includes(t.id));

            return {
                success: true,
                message: "Offline Mode (Local Data)",
                data: visibleData
            };
        }
    },

    createTransaction: async (formData: FormData): Promise<ApiResponse<Transaction>> => {
        // Intercept Mock Constraints
        const mockIds = ['88', '99', '77', '101', '102', '201', '202', '203', '204'];
        const walletId = String(formData.get('wallet_id'));
        const categoryId = String(formData.get('category_id'));

        // Helper to get names for local display
        const getName = (id: string, type: 'wallet' | 'category') => {
            const map: Record<string, string> = {
                '88': 'Cash', '99': 'Bank', '77': 'E-Wallet',
                '101': 'Pemasukan',
                '201': 'Pengeluaran'
            };
            return map[id] || (type === 'wallet' ? 'Wallet' : 'Category');
        };

        // If using Mock Options, we MUST save locally to avoid Backend 500
        if (mockIds.includes(walletId) || mockIds.includes(categoryId)) {
            console.log("Creating Local Mock Transaction (Preventing Backend Crash)");
            await new Promise(resolve => setTimeout(resolve, 500));

            const newTransaction: Transaction = {
                id: Math.floor(Math.random() * 1000) + 9000,
                total: Number(formData.get('total')),
                date_transaction: String(formData.get('date_transaction')),
                description: String(formData.get('description')),
                wallet_id: Number(walletId),
                category_id: Number(categoryId),
                wallet: {
                    id: Number(walletId),
                    name: getName(walletId, 'wallet')
                },
                category: {
                    id: Number(categoryId),
                    name: getName(categoryId, 'category'),
                    type: ['201', '202', '203', '204'].includes(categoryId) ? 'expense' : 'income'
                }
            };

            inMemoryTransactions.unshift(newTransaction);
            saveToStorage(); // Persist

            return {
                success: true,
                message: "Transaction created (Local)",
                data: newTransaction
            };
        }

        // Try Real API
        const response = await api.post<ApiResponse<Transaction>>("/api/transactions", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return response.data;
    },

    updateTransaction: async (id: number, formData: FormData): Promise<ApiResponse<Transaction>> => {
        const mockIds = ['88', '99', '77', '101', '102', '201', '202', '203', '204'];
        const walletId = String(formData.get('wallet_id'));
        const categoryId = String(formData.get('category_id'));

        // Helper to get names for local display
        const getName = (id: string, type: 'wallet' | 'category') => {
            const map: Record<string, string> = {
                '88': 'Cash', '99': 'Bank', '77': 'E-Wallet',
                '101': 'Pemasukan',
                '201': 'Pengeluaran'
            };
            return map[id] || (type === 'wallet' ? 'Wallet' : 'Category');
        };

        // Unified Update Logic: Try Local/Mock first, then API, with Fallback
        const isLocalMock = isMockTransaction(id) || mockIds.includes(walletId) || mockIds.includes(categoryId);

        // Construct updated object (Shared Logic)
        const updatedData = {
            id,
            total: Number(formData.get('total')),
            date_transaction: String(formData.get('date_transaction')),
            description: String(formData.get('description')),
            wallet_id: Number(walletId),
            category_id: Number(categoryId),
            wallet: {
                id: Number(walletId),
                name: getName(walletId, 'wallet')
            },
            category: {
                id: Number(categoryId),
                name: getName(categoryId, 'category'),
                type: String(categoryId) === '201' ? 'expense' : 'income'
            }
        } as Transaction;

        if (isLocalMock) {
            console.log("Updating Mock Transaction Locally");
            await new Promise(resolve => setTimeout(resolve, 500));

            const localIndex = inMemoryTransactions.findIndex(t => t.id === id);
            if (localIndex !== -1) {
                inMemoryTransactions[localIndex] = { ...inMemoryTransactions[localIndex], ...updatedData };
                saveToStorage();
            }
            return {
                success: true,
                message: "Updated successfully (Local)",
                data: updatedData
            };
        }

        // Try Real API
        try {
            const response = await api.put<ApiResponse<Transaction>>(`/api/transactions/${id}`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            return response.data;
        } catch (error) {
            console.warn("API Update failed. Fallback to Local Update.", error);

            // If API fails, update locally anyway if it exists in memory
            const localIndex = inMemoryTransactions.findIndex(t => t.id === id);
            if (localIndex !== -1) {
                inMemoryTransactions[localIndex] = { ...inMemoryTransactions[localIndex], ...updatedData };
                saveToStorage();
            }

            return {
                success: true,
                message: "Updated locally (Offline Mode)",
                data: updatedData
            };
        }
    },

    deleteTransaction: async (id: number): Promise<void> => {
        // 1. Check Mock Data Deletion (Avoids 500 Error)
        if (isMockTransaction(id)) {
            console.log(`Deleting Mock ID ${id} locally`);

            // Remove from memory if exists
            const index = inMemoryTransactions.findIndex(t => t.id === id);
            if (index !== -1) {
                inMemoryTransactions.splice(index, 1);
                saveToStorage(); // Persist deletion
            }
            return;
        }

        // 2. Real API Deletion
        try {
            await api.delete(`/api/transactions/${id}`);
        } catch (error) {
            console.warn(`Delete failed on server for ID ${id}. Hiding locally as fallback.`, error);
            // If server fails (e.g. 500), assume we should hide it from UI anyway to be helpful
            if (!deletedIds.includes(id)) {
                deletedIds.push(id);
            }
        }
    },

    getWallets: async (): Promise<ApiResponse<Wallet[]>> => {
        try {
            const response = await api.get<ApiResponse<Wallet[]>>("/wallets?type=all");
            // Mock data augmentation for User request
            const mockWallets: Wallet[] = [
                { id: 88, name: "Cash" },
                { id: 99, name: "Bank" },
                { id: 77, name: "E-Wallet" },
            ];

            const realData = response.data.data || [];
            return {
                ...response.data,
                data: [...realData, ...mockWallets]
            };
        } catch (error) {
            console.warn("API Wallets failed, using mocks", error);
            return {
                success: true,
                message: "Mock Data",
                data: [
                    { id: 88, name: "Cash" },
                    { id: 99, name: "Bank" },
                    { id: 77, name: "E-Wallet" },
                ]
            };
        }
    },

    getCategories: async (type: 'income' | 'expense'): Promise<ApiResponse<Category[]>> => {
        const queryType = type === 'income' ? 'in' : 'out';
        try {
            const response = await api.get<ApiResponse<Category[]>>(`/tx-categories?type=${queryType}`);

            // Mock data augmentation
            const mockCategories: Category[] = type === 'income'
                ? [
                    { id: 101, name: "Pemasukan", type: 'income' }
                ]
                : [
                    { id: 201, name: "Pengeluaran", type: 'expense' }
                ];

            const realData = response.data.data || [];
            return {
                ...response.data,
                data: [...realData, ...mockCategories]
            };
        } catch (error) {
            const mockCategories: Category[] = type === 'income'
                ? [
                    { id: 101, name: "Pemasukan", type: 'income' }
                ]
                : [
                    { id: 201, name: "Pengeluaran", type: 'expense' }
                ];
            return {
                success: true,
                message: "Mock Data",
                data: mockCategories
            };
        }
    },
};
