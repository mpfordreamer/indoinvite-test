import api from "@/lib/axios";
import { LoginResponse } from "@/types";

export const authService = {
    login: async (email: string, password: string): Promise<LoginResponse> => {
        // Mock login for verify credentials
        if (email === "user@user.com" && password === "user") {
            // Simulate network delay
            await new Promise((resolve) => setTimeout(resolve, 500));
            return {
                user: {
                    id: 1,
                    name: "Test User",
                    email: "user@user.com",
                },
                token: "mock-jwt-token-for-testing",
            };
        }

        const response = await api.post<LoginResponse>("/auth/login", {
            email,
            password,
        });
        return response.data;
    },
};
