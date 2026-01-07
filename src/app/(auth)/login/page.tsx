"use client";

import { useForm } from "react-hook-form";
// import { z } from "zod"; // Unused import
import * as z from "zod"; // Fixed import style if needed, or just use z
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
});

type LoginValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
    const { login } = useAuth();
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "user@user.com",
            password: "user",
        }
    });

    const onSubmit = (data: LoginValues) => {
        login.mutate(data);
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#E0F2FE] via-[#DBEAFE] to-white p-4 font-sans">
            <Card className="w-full max-w-[400px] rounded-3xl border-0 bg-white dark:bg-white shadow-2xl shadow-black/10 text-slate-900 dark:text-slate-900">
                <CardHeader className="space-y-4 pt-10 text-center pb-2">
                    <div className="mx-auto flex h-20 w-auto items-center justify-center">
                        {/* Using standard img for quick asset loading from public folder */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/indoinvite.webp"
                            alt="IndoInvite Logo"
                            className="h-16 w-auto object-contain"
                        />
                    </div>
                    <div className="space-y-2">
                        <CardTitle className="text-2xl font-bold tracking-tight text-black dark:text-black">
                            Masuk dengan email
                        </CardTitle>
                        <p className="text-sm text-slate-500 mx-auto max-w-[260px] leading-relaxed dark:text-slate-500">
                            Kelola keuangan Anda dengan mudah dan efisien.
                        </p>
                    </div>
                </CardHeader>
                <CardContent className="px-8 pb-10">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <div className="space-y-2">
                            <div className="relative">
                                <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                                    <Mail className="h-4 w-4" />
                                </div>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="Email"
                                    {...register("email")}
                                    className={`pl-10 h-11 bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-500 focus:bg-white transition-all dark:bg-slate-50 dark:text-slate-900 dark:placeholder:text-slate-500 dark:border-slate-200 ${errors.email ? "border-red-500" : ""}`}
                                />
                            </div>
                            {errors.email && (
                                <span className="text-xs text-red-500 block ml-1">{errors.email.message}</span>
                            )}
                        </div>

                        <div className="space-y-2">
                            <div className="relative">
                                <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                                    <Lock className="h-4 w-4" />
                                </div>
                                <Input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Kata Sandi"
                                    {...register("password")}
                                    className={`pl-10 pr-10 h-11 bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-500 focus:bg-white transition-all dark:bg-slate-50 dark:text-slate-900 dark:placeholder:text-slate-500 dark:border-slate-200 ${errors.password ? "border-red-500" : ""}`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-900"
                                >
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                            {errors.password && (
                                <span className="text-xs text-red-500 block ml-1">{errors.password.message}</span>
                            )}
                        </div>

                        <Button
                            type="submit"
                            className="w-full h-11 bg-slate-900 text-white hover:bg-black rounded-xl font-semibold shadow-2xl shadow-slate-900/20 mt-2 dark:bg-slate-900 dark:text-white dark:hover:bg-black"
                            isLoading={login.isPending}
                        >
                            Masuk Sekarang
                        </Button>

                        {login.isError && (
                            <div className="rounded-lg bg-red-50 p-3 text-sm text-center text-red-500 animate-in fade-in-0 zoom-in-95">
                                Gagal masuk. Periksa kembali email dan kata sandi Anda.
                            </div>
                        )}
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
