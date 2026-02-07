import React, { useState } from 'react';
import { Search, LayoutDashboard, Bell, Settings } from 'lucide-react';
import { SummaryCards } from './SummaryCards';
import { GridTable } from '../GridTable/GridTable';
import { AddEmployeeModal } from './AddEmployeeModal';
import { employees as initialEmployees, type Employee } from '../../data/employees';

export const Dashboard: React.FC = () => {
    const [quickFilterText, setQuickFilterText] = useState('');
    const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const handleAddEmployee = (employeeData: Omit<Employee, 'id'>) => {
        const newId = Math.max(...employees.map(e => e.id), 0) + 1;
        const newEmployee: Employee = {
            ...employeeData,
            id: newId
        };
        setEmployees(prev => [...prev, newEmployee]);
    };

    return (
        <div className="min-h-screen bg-gray-50/50 flex font-sans text-gray-900">
            <aside className="fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200 hidden lg:block z-30">
                <div className="h-16 flex items-center px-6 border-b border-gray-100">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                        <LayoutDashboard className="text-white" size={18} />
                    </div>
                    <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-700">
                        H R M S
                    </span>
                </div>

                <nav className="p-4 space-y-1">
                    <a href="#" className="flex items-center px-4 py-3 text-blue-700 bg-blue-50 rounded-xl font-medium">
                        <LayoutDashboard size={20} className="mr-3" />
                        Dashboard
                    </a>
                </nav>

                <div className="absolute bottom-0 w-full p-4 border-t border-gray-100">
                    <div className="flex items-center p-2 rounded-xl hover:bg-gray-50 cursor-pointer">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 mr-3"></div>
                        <div>
                            <p className="text-sm font-medium text-gray-900">Admin User</p>
                            <p className="text-xs text-gray-500">admin@company.com</p>
                        </div>
                    </div>
                </div>
            </aside>

            <div className="flex-1 flex flex-col lg:ml-64 relative">
                <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-50/50 to-transparent -z-10 pointer-events-none"></div>

                <header className="sticky top-0 z-20 px-8 py-4 bg-white/80 backdrop-blur-md border-b border-gray-200/50 flex justify-between items-center">
                    <div className="flex items-center lg:hidden">
                        <LayoutDashboard className="text-blue-600 mr-2" size={24} />
                        <h1 className="text-lg font-bold">HRMS</h1>
                    </div>

                    <div className="flex-1 max-w-xl mx-auto hidden md:block">
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-3 py-2.5 border-none bg-gray-100/50 rounded-xl text-sm placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 focus:shadow-sm transition-all duration-200"
                                placeholder="Search for employees, departments..."
                                value={quickFilterText}
                                onChange={(e) => setQuickFilterText(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors relative">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                            <Settings size={20} />
                        </button>
                    </div>
                </header>

                <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8 overflow-y-auto">
                    <div className="max-w-7xl mx-auto space-y-8">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Overview</h2>
                            <p className="text-gray-500 mt-1">Welcome back, here's what's happening today.</p>
                        </div>

                        <SummaryCards data={employees} />

                        <div className="space-y-4">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                                <h3 className="text-lg font-bold text-gray-900">Employee Directory</h3>
                                <div className="flex space-x-2 mt-2 sm:mt-0">
                                    <div className="relative md:hidden">
                                        <input
                                            type="text"
                                            placeholder="Search..."
                                            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm"
                                            value={quickFilterText}
                                            onChange={(e) => setQuickFilterText(e.target.value)}
                                        />
                                    </div>
                                    <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm transition-all">
                                        Filter
                                    </button>
                                    <button 
                                        onClick={() => setIsAddModalOpen(true)}
                                        className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-md shadow-blue-200 transition-all flex items-center"
                                    >
                                        <span className="mr-1">+</span> Add Employee
                                    </button>
                                </div>
                            </div>
                            <GridTable data={employees} quickFilterText={quickFilterText} />
                        </div>
                    </div>
                </main>
            </div>

            <AddEmployeeModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onAdd={handleAddEmployee}
                existingEmployees={employees}
            />
        </div>
    );
};
