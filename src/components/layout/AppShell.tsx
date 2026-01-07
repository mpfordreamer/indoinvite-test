import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

interface AppShellProps {
    children: React.ReactNode;
    title: string;
}

const AppShell = ({ children, title }: AppShellProps) => {
    return (
        <div className="min-h-screen bg-slate-50">
            <Sidebar />
            <div className="md:pl-64 flex flex-col min-h-screen">
                <Header title={title} />
                <main className="flex-1 p-8">
                    <div className="mx-auto max-w-6xl">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AppShell;
