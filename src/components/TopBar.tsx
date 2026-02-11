import React from 'react';
import { Academy } from '../data/types';

interface TopBarProps {
    filters: {
        academy: Academy | 'All';
        athleteId: string | 'All';
        dateRange: [string, string];
    };
    setFilters: (filters: any) => void;
    availableAthletes: { id: string; name: string }[];
}

export const TopBar: React.FC<TopBarProps> = ({ filters, setFilters, availableAthletes }) => {
    const academies = ['All', ...Object.values(Academy)];
    const dates = [
        '2024-01-01', '2024-02-01', '2024-03-01',
        '2024-04-01', '2024-05-01', '2024-06-01'
    ];

    return (
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex flex-wrap items-center gap-6 sticky top-0 z-10">
            <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-muted uppercase tracking-wider">Academy</label>
                <select
                    value={filters.academy}
                    onChange={(e) => setFilters({ ...filters, academy: e.target.value, athleteId: 'All' })}
                    className="bg-gray-50 border border-gray-300 text-text text-sm rounded-lg focus:ring-primary focus:border-primary block w-48 p-2"
                >
                    {academies.map((a) => (
                        <option key={a} value={a}>
                            {a}
                        </option>
                    ))}
                </select>
            </div>

            <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-muted uppercase tracking-wider">Athlete</label>
                <select
                    value={filters.athleteId}
                    onChange={(e) => setFilters({ ...filters, athleteId: e.target.value })}
                    className="bg-gray-50 border border-gray-300 text-text text-sm rounded-lg focus:ring-primary focus:border-primary block w-64 p-2"
                >
                    <option value="All">All Athletes</option>
                    {availableAthletes.map((ath) => (
                        <option key={ath.id} value={ath.id}>
                            {ath.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-muted uppercase tracking-wider">Start Date</label>
                <select
                    value={filters.dateRange[0]}
                    onChange={(e) => setFilters({ ...filters, dateRange: [e.target.value, filters.dateRange[1]] })}
                    className="bg-gray-50 border border-gray-300 text-text text-sm rounded-lg focus:ring-primary focus:border-primary block w-40 p-2"
                >
                    {dates.map((d) => (
                        <option key={d} value={d} disabled={d > filters.dateRange[1]}>
                            {d}
                        </option>
                    ))}
                </select>
            </div>

            <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-muted uppercase tracking-wider">End Date</label>
                <select
                    value={filters.dateRange[1]}
                    onChange={(e) => setFilters({ ...filters, dateRange: [filters.dateRange[0], e.target.value] })}
                    className="bg-gray-50 border border-gray-300 text-text text-sm rounded-lg focus:ring-primary focus:border-primary block w-40 p-2"
                >
                    {dates.map((d) => (
                        <option key={d} value={d} disabled={d < filters.dateRange[0]}>
                            {d}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
};
