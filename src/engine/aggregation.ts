import { Athlete, BodyComposition, PerformanceMetric, KPIStats, Academy } from '../data/types';

export function sanitizeNumber(val: any, fallback: number = 0): number {
    if (typeof val !== 'number' || isNaN(val)) return fallback;
    return val;
}

export function calculateKPIs(athletes: Athlete[]): KPIStats {
    if (athletes.length === 0) {
        return { avgWeight: 0, avgBodyFat: 0, latestPerformance: 0, trendDelta: 0 };
    }

    let totalWeight = 0;
    let totalFat = 0;
    let weightCount = 0;
    let fatCount = 0;

    let latestPerfTotal = 0;
    let prevPerfTotal = 0;
    let perfCount = 0;

    athletes.forEach((ath) => {
        // Body Comp
        const latestBC = ath.bodyComposition[ath.bodyComposition.length - 1];
        if (latestBC) {
            totalWeight += latestBC.weightKg;
            totalFat += latestBC.bodyFatPercent;
            weightCount++;
            fatCount++;
        }

        // Performance
        const latestP = ath.performance[ath.performance.length - 1];
        const prevP = ath.performance[ath.performance.length - 2];

        if (latestP) {
            const val = getPrimaryMetric(latestP, ath.academy);
            if (val !== undefined) {
                latestPerfTotal += val;
                perfCount++;
            }
        }

        if (prevP) {
            const val = getPrimaryMetric(prevP, ath.academy);
            if (val !== undefined) {
                prevPerfTotal += val;
            }
        }
    });

    const latestPerfAvg = perfCount > 0 ? latestPerfTotal / perfCount : 0;
    const prevPerfAvg = perfCount > 0 ? prevPerfTotal / perfCount : 0;
    const trendDelta = prevPerfAvg === 0 ? 0 : ((latestPerfAvg - prevPerfAvg) / prevPerfAvg) * 100;

    return {
        avgWeight: weightCount > 0 ? totalWeight / weightCount : 0,
        avgBodyFat: fatCount > 0 ? totalFat / fatCount : 0,
        latestPerformance: latestPerfAvg,
        trendDelta
    };
}

function getPrimaryMetric(p: PerformanceMetric, academy: Academy): number | undefined {
    switch (academy) {
        case Academy.Football: return p.enduranceScore;
        case Academy.Archery: return p.accuracyPercent;
        case Academy.Climbing: return p.gripStrengthKg;
        default: return undefined;
    }
}

export function prepareTrendData(athletes: Athlete[]) {
    const dateMap: Record<string, { weight: number; fat: number; perf: number; count: number }> = {};

    athletes.forEach((ath) => {
        ath.bodyComposition.forEach((bc) => {
            if (!dateMap[bc.date]) dateMap[bc.date] = { weight: 0, fat: 0, perf: 0, count: 0 };
            dateMap[bc.date].weight += bc.weightKg;
            dateMap[bc.date].fat += bc.bodyFatPercent;
        });

        ath.performance.forEach((p) => {
            if (!dateMap[p.date]) dateMap[p.date] = { weight: 0, fat: 0, perf: 0, count: 0 };
            const val = getPrimaryMetric(p, ath.academy);
            if (val !== undefined) {
                dateMap[p.date].perf += val;
                dateMap[p.date].count++;
            }
        });
    });

    return Object.entries(dateMap)
        .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
        .map(([date, vals]) => ({
            date,
            weight: sanitizeNumber(vals.weight / (athletes.length || 1)),
            fat: sanitizeNumber(vals.fat / (athletes.length || 1)),
            performance: sanitizeNumber(vals.count > 0 ? vals.perf / vals.count : 0)
        }));
}

export function prepareComparisonData(athletes: Athlete[]) {
    // Return top 20 athletes by name to avoid overcrowding the bar chart
    return athletes.slice(0, 20).map((ath) => {
        const latestP = ath.performance[ath.performance.length - 1];
        return {
            name: ath.name,
            value: sanitizeNumber(latestP ? getPrimaryMetric(latestP, ath.academy) : 0)
        };
    });
}

export function sanitizeChartData<T extends Record<string, any>>(data: T[]): T[] {
    return data.map((item) => {
        const sanitized: any = { ...item };
        Object.keys(sanitized).forEach((key) => {
            const val = sanitized[key];
            if (typeof val === 'number') {
                sanitized[key] = isNaN(val) ? 0 : val;
            } else if (val === undefined || val === null) {
                if (typeof item[key] === 'string') sanitized[key] = '';
                else sanitized[key] = 0;
            }
        });
        return sanitized;
    });
}
