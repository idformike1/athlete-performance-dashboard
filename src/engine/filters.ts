import { Athlete, FilterState, Academy } from '../data/types';
import { stableSort } from './sort';

export function filterAthletes(athletes: Athlete[], academy: Academy | 'All'): Athlete[] {
    if (academy === 'All') return athletes;
    return athletes.filter((a) => a.academy === academy);
}

export function searchAthletes(athletes: Athlete[], query: string): Athlete[] {
    const lowerQuery = query.toLowerCase();
    return athletes.filter((a) =>
        a.name.toLowerCase().includes(lowerQuery) ||
        a.id.toLowerCase().includes(lowerQuery)
    );
}

export function sortAthletesAlphabetically(athletes: Athlete[]): Athlete[] {
    return stableSort(athletes, (a, b) => a.name.localeCompare(b.name));
}

export function filterRecordsByDate<T extends { date: string }>(
    records: T[],
    startDate: string,
    endDate: string
): T[] {
    return records.filter((r) => r.date >= startDate && r.date <= endDate);
}
