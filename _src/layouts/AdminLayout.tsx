import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Brain,
    FileText,
    Layers,
    Sparkles,
    Globe,
    Smartphone,
    Calendar,
    BarChart3,
    Bell,
    CreditCard,
    Shield,
    Settings,
    Search,
    Menu,
    X,
    LogOut,
    ChevronDown,
    TrendingUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface AdminLayoutProps {
    children: React.ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
    const location = useLocation();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const sidebarItems = [
        { icon: LayoutDashboard, label: 'Founder Dashboard', path: '/admin/dashboard', highlight: true },
        { icon: Users, label: 'Clients Intelligence', path: '/admin/clients', highlight: false },
        { icon: Brain, label: 'Assessments Engine', path: '/admin/assessments', highlight: false },
        { icon: FileText, label: 'Reports Center', path: '/admin/reports', highlight: false },
        { icon: Layers, label: 'Combined Report Studio', path: '/admin/combined-reports', highlight: true },
        { icon: Sparkles, label: 'AI Insight Engine', path: '/admin/ai-insights', highlight: true },
        { icon: Shield, label: 'Counselor Decision Panel', path: '/admin/counselor-panel', highlight: true },
        { icon: TrendingUp, label: 'Predictive Career Engine', path: '/admin/predictive-engine', highlight: true },
        { icon: Globe, label: 'Website CMS', path: '/admin/cms', highlight: false },
        { icon: Smartphone, label: 'Mobile App Control', path: '/admin/app-control', highlight: false },
        { icon: Calendar, label: 'Appointments', path: '/admin/appointments', highlight: false },
        { icon: BarChart3, label: 'Analytics Lab', path: '/admin/analytics', highlight: false },
        { icon: Shield, label: 'Admin Roles', path: '/admin/roles', highlight: false },
        { icon: Settings, label: 'System Settings', path: '/admin/settings', highlight: false },
    ];

    const handleLogout = () => {
        // Implement logout logic here
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans flex text-slate-800 selection:bg-blue-100">
            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 shadow-sm transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static",
                    !sidebarOpen && "-translate-x-full lg:hidden"
                )}
            >
                <div className="h-full flex flex-col">
                    {/* Logo Section */}
                    <div className="h-16 flex items-center px-6 border-b border-slate-100">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
                                D
                            </div>
                            <div>
                                <h1 className="font-serif text-lg font-bold text-slate-900 tracking-tight">DecodeMinds</h1>
                                <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Intelligence C-Panel</p>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="ml-auto lg:hidden"
                            onClick={() => setSidebarOpen(false)}
                        >
                            <X className="w-5 h-5" />
                        </Button>
                    </div>

                    {/* Navigation */}
                    <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1 custom-scrollbar">
                        <div className="mb-2 px-2 text-xs font-semibold text-slate-400 uppercase tracking-widest">
                            Main Menu
                        </div>
                        {sidebarItems.map((item, index) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={index}
                                    to={item.path}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group relative",
                                        isActive
                                            ? "bg-blue-50 text-blue-700 shadow-sm"
                                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                                        item.highlight && !isActive && "text-purple-600 hover:bg-purple-50 hover:text-purple-700"
                                    )}
                                >
                                    <item.icon className={cn(
                                        "w-5 h-5 transition-colors",
                                        isActive ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600",
                                        item.highlight && !isActive && "text-purple-500 group-hover:text-purple-600"
                                    )} />
                                    <span>{item.label}</span>
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute left-0 w-1 h-6 bg-blue-600 rounded-r-full"
                                        />
                                    )}
                                    {item.highlight && (
                                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* User Profile - Bottom */}
                    <div className="p-4 border-t border-slate-100 bg-slate-50/50">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button className="flex items-center gap-3 w-full hover:bg-white p-2 rounded-lg transition-colors group border border-transparent hover:border-slate-200">
                                    <Avatar className="h-9 w-9 border border-white shadow-sm">
                                        <AvatarImage src="https://github.com/shadcn.png" />
                                        <AvatarFallback>DM</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 text-left">
                                        <p className="text-sm font-semibold text-slate-900 group-hover:text-blue-700">Decode Minds Admin</p>
                                        <p className="text-xs text-slate-500">Super Admin</p>
                                    </div>
                                    <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-600" />
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56">
                                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>Profile</DropdownMenuItem>
                                <DropdownMenuItem>Settings</DropdownMenuItem>
                                <DropdownMenuItem>Support</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-red-600" onClick={handleLogout}>
                                    <LogOut className="w-4 h-4 mr-2" />
                                    Logout
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 transition-all duration-300">
                {/* Top Header */}
                <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-40 px-4 md:px-8 flex items-center justify-between gap-4 shadow-sm/50">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="lg:hidden"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <Menu className="w-5 h-5" />
                        </Button>

                        {/* Global Search */}
                        <div className="relative hidden md:block w-96">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input
                                placeholder="Search clients, reports, or data..."
                                className="pl-10 bg-slate-50 border-slate-200 hover:border-slate-300 focus:bg-white transition-all rounded-full h-10"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-3 md:gap-5">
                        <div className="hidden md:flex items-center gap-1">
                            <Button variant="outline" size="sm" className="hidden sm:flex rounded-full border-blue-200 text-blue-700 bg-blue-50 hover:bg-blue-100 hover:text-blue-800">
                                <Sparkles className="w-3.5 h-3.5 mr-2" />
                                New Insight
                            </Button>
                            <Button className="rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20">
                                + Quick Create
                            </Button>
                        </div>

                        <div className="h-8 w-px bg-slate-200 hidden md:block" />

                        <Button variant="ghost" size="icon" className="relative text-slate-500 hover:text-slate-700">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                        </Button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50">
                    <div className="max-w-7xl mx-auto">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={location.pathname}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.2 }}
                            >
                                {children}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
