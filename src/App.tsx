import React, { useState, useMemo } from 'react';
import { SOURCE_DATASET } from './data/generator';
import { ViewMode, FilterState, Academy } from './data/types';
import { filterAthletes, filterRecordsByDate } from './engine/filters';
import { calculateKPIs, prepareTrendData, prepareComparisonData } from './engine/aggregation';
import { TopBar } from './components/TopBar';
import { KPICards } from './components/KPICards';
import { Charts } from './components/Charts';
import { DataTable } from './components/DataTable';

const App: React.FC = () => {
    const [filters, setFilters] = useState<FilterState>({
        academy: 'All',
        athleteId: 'All',
        dateRange: ['2024-01-01', '2024-06-01']
    });

    const viewMode = filters.athleteId !== 'All' ? ViewMode.ATHLETE : ViewMode.ACADEMY;

    // 1. Filter Athletes by Academy (and maybe search if implemented)
    const academyFilteredAthletes = useMemo(() => {
        return filterAthletes([...SOURCE_DATASET], filters.academy as Academy | 'All');
    }, [filters.academy]);

    // 2. Select Single Athlete or all in Academy
    const targetAthletes = useMemo(() => {
        if (filters.athleteId !== 'All') {
            const found = academyFilteredAthletes.find(a => a.id === filters.athleteId);
            return found ? [found] : [];
        }
        return academyFilteredAthletes;
    }, [academyFilteredAthletes, filters.athleteId]);

    // 3. Filter Records within those athletes by date
    const filteredData = useMemo(() => {
        return targetAthletes.map(ath => ({
            ...ath,
            bodyComposition: filterRecordsByDate(ath.bodyComposition, filters.dateRange[0], filters.dateRange[1]),
            performance: filterRecordsByDate(ath.performance, filters.dateRange[0], filters.dateRange[1])
        }));
    }, [targetAthletes, filters.dateRange]);

    // 4. Compute Stats & Chart Data
    const stats = useMemo(() => calculateKPIs(filteredData), [filteredData]);
    const trendData = useMemo(() => prepareTrendData(filteredData), [filteredData]);
    const comparisonData = useMemo(() => {
        return viewMode === ViewMode.ACADEMY ? prepareComparisonData(filteredData) : [];
    }, [filteredData, viewMode]);

    return (
        <div className="min-h-screen bg-background pb-12">
            <TopBar
                filters={filters}
                setFilters={setFilters}
                availableAthletes={academyFilteredAthletes.map(a => ({ id: a.id, name: a.name }))}
            />

            <main className="max-w-[1440px] mx-auto px-6 py-8 flex flex-col gap-8">
                <header className="flex flex-col gap-1">
                    <h1 className="text-text">
                        {viewMode === ViewMode.ACADEMY
                            ? `${filters.academy} Academy Overview`
                            : `Athlete Profile: ${targetAthletes[0]?.name || ''}`
                        }
                    </h1>
                    <p className="text-muted text-sm font-medium">
                        Analytical dashboard for performance and body composition monitoring.
                    </p>
                </header>

                <KPICards stats={stats} />

                <div className="flex flex-col gap-8">
                    <Charts
                        trendData={trendData}
                        comparisonData={comparisonData}
                        viewMode={viewMode}
                    />

                    <div className="flex flex-col gap-4">
                        <h2 className="text-text">Detailed Athlete Records</h2>
                        <DataTable
                            athletes={filteredData}
                            academy={filters.academy as Academy | 'All'}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;
