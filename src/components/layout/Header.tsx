import { Bell, User } from "lucide-react";

const Header = ({ title }: { title: string }) => {
    return (
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8">
            <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
            <div className="flex items-center gap-4">
                <button className="rounded-full p-2 text-slate-500 hover:bg-slate-100">
                    <Bell className="h-5 w-5" />
                </button>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                    <User className="h-5 w-5" />
                </div>
            </div>
        </header>
    );
};

export default Header;
