import React, { useMemo } from 'react';
import { Users, UserCheck, DollarSign, TrendingUp } from 'lucide-react';
import type { Employee } from '../../data/employees';

interface SummaryCardsProps {
    data: Employee[];
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({ data }) => {
    const stats = useMemo(() => {
        const totalEmployees = data.length;
        const activeEmployees = data.filter(e => e.isActive).length;
        const totalSalary = data.reduce((sum, e) => sum + e.salary, 0);
        const avgSalary = totalEmployees > 0 ? Math.round(totalSalary / totalEmployees) : 0;

        return { totalEmployees, activeEmployees, avgSalary };
    }, [data]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="relative overflow-hidden bg-white p-6 rounded-2xl shadow-sm border border-gray-100 group hover:shadow-md transition-shadow duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="relative flex items-center">
                    <div className="p-3 bg-blue-100/50 rounded-xl mr-4 group-hover:bg-blue-100 transition-colors">
                        <Users className="text-blue-600" size={28} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium mb-1">Total Employees</p>
                        <div className="flex items-baseline">
                            <p className="text-3xl font-bold text-gray-900">{stats.totalEmployees}</p>
                            <span className="ml-2 text-xs font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full flex items-center">
                                <TrendingUp size={10} className="mr-0.5" /> +12%
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative overflow-hidden bg-white p-6 rounded-2xl shadow-sm border border-gray-100 group hover:shadow-md transition-shadow duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full -mr-16 -mt-16 opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="relative flex items-center">
                    <div className="p-3 bg-emerald-100/50 rounded-xl mr-4 group-hover:bg-emerald-100 transition-colors">
                        <UserCheck className="text-emerald-600" size={28} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium mb-1">Active Team Members</p>
                        <div className="flex items-baseline">
                            <p className="text-3xl font-bold text-gray-900">{stats.activeEmployees}</p>
                            <span className="ml-2 text-sm text-gray-400">/ {stats.totalEmployees}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative overflow-hidden bg-white p-6 rounded-2xl shadow-sm border border-gray-100 group hover:shadow-md transition-shadow duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16 opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="relative flex items-center">
                    <div className="p-3 bg-indigo-100/50 rounded-xl mr-4 group-hover:bg-indigo-100 transition-colors">
                        <DollarSign className="text-indigo-600" size={28} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium mb-1">Avg. Annual Salary</p>
                        <p className="text-3xl font-bold text-gray-900">
                            ${stats.avgSalary.toLocaleString()}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
