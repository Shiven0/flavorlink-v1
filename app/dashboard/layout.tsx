import { Sidebar } from '@/components/dashboard/sidebar';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen flex-col md:flex-row md:overflow-hidden bg-slate-50">
            <div className="w-full flex-none md:w-72">
                <Sidebar />
            </div>
            <div className="flex-grow md:overflow-y-auto">
                <div className="p-6 md:p-12 max-w-7xl mx-auto w-full">
                    {children}
                </div>
            </div>
        </div>
    );
}
