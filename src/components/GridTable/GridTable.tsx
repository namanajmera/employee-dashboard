import React, { useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import {
    ModuleRegistry,
    ClientSideRowModelModule,
    ValidationModule,
    TextFilterModule,
    NumberFilterModule,
    PaginationModule
} from 'ag-grid-community';
import type {
    ColDef,
    ICellRendererParams,
    ValueFormatterParams,
    ValueGetterParams
} from 'ag-grid-community';
import type { Employee } from '../../data/employees';
import { CheckCircle2, XCircle, Star } from 'lucide-react';
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";

ModuleRegistry.registerModules([
    ClientSideRowModelModule,
    ValidationModule,
    TextFilterModule,
    NumberFilterModule,
    PaginationModule
]);

interface GridTableProps {
    data: Employee[];
    quickFilterText: string;
}

export const GridTable: React.FC<GridTableProps> = ({ data, quickFilterText }) => {

    const StatusRenderer = (params: ICellRendererParams) => {
        const isActive = params.value;
        return (
            <span className={`flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${isActive
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-rose-50 text-rose-700 border-rose-200'
                }`}>
                {isActive ? <CheckCircle2 size={12} className="mr-1.5" /> : <XCircle size={12} className="mr-1.5" />}
                {isActive ? 'Active' : 'Inactive'}
            </span>
        );
    };

    const RatingRenderer = (params: ICellRendererParams) => {
        const rating = params.value;
        let colorClass = 'text-emerald-600';
        let bgClass = 'bg-emerald-50';

        if (rating < 4.0) {
            colorClass = 'text-rose-600';
            bgClass = 'bg-rose-50';
        } else if (rating < 4.5) {
            colorClass = 'text-amber-600';
            bgClass = 'bg-amber-50';
        }

        return (
            <div className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-6 rounded ${bgClass} ${colorClass} font-bold mr-2 text-xs`}>
                    {rating}
                </div>
                <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                            key={star}
                            size={12}
                            className={`${star <= Math.round(rating) ? colorClass : 'text-gray-200'} ml-0.5`}
                            fill={star <= Math.round(rating) ? "currentColor" : "none"}
                        />
                    ))}
                </div>
            </div>
        );
    };

    const currencyFormatter = (params: ValueFormatterParams) => {
        return '$' + params.value.toLocaleString();
    };

    const columnDefs = useMemo<ColDef<Employee>[]>(() => [
        {
            headerName: "Employee Name",
            field: "firstName",
            valueGetter: (p: ValueGetterParams<Employee>) => `${p.data?.firstName} ${p.data?.lastName}`,
            minWidth: 200,
            filter: 'agTextColumnFilter',
            checkboxSelection: true,
            headerCheckboxSelection: true,
            cellClass: "font-medium text-gray-900"
        },
        {
            field: "department",
            filter: 'agTextColumnFilter',
            enableRowGroup: true,
            cellClass: "text-gray-600"
        },
        {
            field: "position",
            filter: 'agTextColumnFilter',
            minWidth: 180,
            cellClass: "text-gray-600"
        },
        {
            field: "salary",
            headerName: "Annual Salary",
            valueFormatter: currencyFormatter,
            filter: 'agNumberColumnFilter',
            type: 'rightAligned',
            cellClass: "font-mono text-gray-700",
            cellRenderer: (params: ICellRendererParams) => (
                <div className="flex items-center justify-end h-full">
                    <span className="text-gray-400 mr-1">$</span>
                    {params.value.toLocaleString()}
                </div>
            )
        },
        { field: "location", filter: 'agTextColumnFilter', cellClass: "text-gray-600" },
        {
            field: "performanceRating",
            headerName: "Rating",
            cellRenderer: RatingRenderer,
            filter: 'agNumberColumnFilter',
            width: 160
        },
        {
            field: "isActive",
            headerName: "Status",
            cellRenderer: StatusRenderer,
            width: 130,
            cellClass: "flex items-center"
        }
    ], []);

    const defaultColDef = useMemo<ColDef>(() => ({
        sortable: true,
        filter: true,
        resizable: true,
        flex: 1,
        minWidth: 120,
    }), []);

    return (
        <div className="ag-theme-quartz w-full h-[650px] shadow-xl shadow-gray-200/50 rounded-xl overflow-hidden border border-gray-200/60 bg-white">
            <AgGridReact
                rowData={data}
                columnDefs={columnDefs}
                defaultColDef={defaultColDef}
                pagination={true}
                paginationPageSize={12}
                paginationPageSizeSelector={[12, 25, 50]}
                quickFilterText={quickFilterText}
                rowSelection="multiple"
                animateRows={true}
                rowHeight={52}
                headerHeight={48}
            />
        </div>
    );
};
