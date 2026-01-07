import { useMutation } from "@tanstack/react-query";
import { authService } from "@/services/auth";
import { setCookie, deleteCookie } from "cookies-next";
import { useRouter } from "next/navigation";

export const useAuth = () => {
    const router = useRouter();

    const loginMutation = useMutation({
        mutationFn: async ({ email, password }: { email: string; password: string }) => {
            return await authService.login(email, password);
        },
        onSuccess: (data) => {
            // Assuming the token is in data.token
            setCookie("token", data.token, { maxAge: 60 * 60 * 24 }); // 1 day
            router.push("/dashboard");
        },
    });

    const logout = () => {
        deleteCookie("token");
        router.push("/login");
    };

    return {
        login: loginMutation,
        logout,
    };
};
