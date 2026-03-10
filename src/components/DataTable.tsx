import React, { useState, useMemo } from 'react';
import { Athlete, Academy } from '../data/types';
import { sortAthletesAlphabetically } from '../engine/filters';

interface DataTableProps {
    athletes: Athlete[];
    academy: Academy | 'All';
}

export const DataTable: React.FC<DataTableProps> = ({ athletes, academy }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 25;

    const sortedAthletes = useMemo(() => sortAthletesAlphabetically(athletes), [athletes]);

    const totalPages = Math.ceil(sortedAthletes.length / pageSize);
    const paginatedAthletes = sortedAthletes.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    const getMetricLabel = (ath: Athlete | undefined) => {
        if (!ath) return 'Metric';
        switch (ath.academy) {
            case Academy.Football: return 'Sprint / Endur';
            case Academy.Archery: return 'Accu / Stab';
            case Academy.Climbing: return 'Grade / Grip';
            default: return 'Metric';
        }
    };

    const getMetricValue = (ath: Athlete) => {
        const latest = ath.performance[ath.performance.length - 1];
        if (!latest) return '-';
        switch (ath.academy) {
            case Academy.Football: return `${latest.sprint40m}s / ${latest.enduranceScore}`;
            case Academy.Archery: return `${latest.accuracyPercent}% / ${latest.stabilityIndex}`;
            case Academy.Climbing: return `${latest.maxRouteGrade} / ${latest.gripStrengthKg}kg`;
            default: return '-';
        }
    };

    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                            <th className="px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">ID</th>
                            <th className="px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Name</th>
                            <th className="px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Academy</th>
                            <th className="px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Age</th>
                            <th className="px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Weight / Fat</th>
                            <th className="px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">{academy === 'All' ? 'Latest Metrics' : getMetricLabel(paginatedAthletes[0])}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {paginatedAthletes.map((ath) => {
                            const latestBC = ath.bodyComposition[ath.bodyComposition.length - 1];
                            return (
                                <tr key={ath.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 text-sm font-mono text-muted">{ath.id}</td>
                                    <td className="px-6 py-4 text-sm font-semibold text-text">{ath.name}</td>
                                    <td className="px-6 py-4 text-sm">
                                        <span className={`px-2 py-1 rounded-md text-xs font-medium ${ath.academy === Academy.Football ? 'bg-blue-50 text-blue-700' :
                                            ath.academy === Academy.Archery ? 'bg-green-50 text-green-700' :
                                                'bg-orange-50 text-orange-700'
                                            }`}>
                                            {ath.academy}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-text">{ath.age}</td>
                                    <td className="px-6 py-4 text-sm text-text">
                                        {latestBC ? `${latestBC.weightKg}kg / ${latestBC.bodyFatPercent}%` : '-'}
                                    </td>
                                    <td className="px-6 py-4 text-sm font-medium text-text">
                                        {getMetricValue(ath)}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
                <span className="text-sm text-muted">
                    Showing <span className="font-medium text-text">{(currentPage - 1) * pageSize + 1}</span> to <span className="font-medium text-text">{Math.min(currentPage * pageSize, sortedAthletes.length)}</span> of <span className="font-medium text-text">{sortedAthletes.length}</span> results
                </span>
                <div className="flex gap-2">
                    <button
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="pagination-btn"
                    >
                        Previous
                    </button>
                    <button
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className="pagination-btn"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
};
