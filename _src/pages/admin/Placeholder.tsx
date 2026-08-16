import { Construction } from "lucide-react";
import { useLocation } from "react-router-dom";

const AdminPlaceholder = () => {
    const location = useLocation();
    const pageName = location.pathname.split('/').pop()?.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 bg-white rounded-3xl border border-dashed border-slate-200">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                <Construction className="w-10 h-10 text-slate-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">{pageName} Module</h2>
            <p className="text-slate-500 max-w-md mx-auto">
                This Elite module is currently under construction. The architecture supports this feature, and it will be available in the next sprint.
            </p>
            <div className="mt-8 p-4 bg-blue-50 text-blue-700 text-sm font-medium rounded-lg">
                Status: planned_for_v2.1
            </div>
        </div>
    );
}

export default AdminPlaceholder;
