export enum Academy {
    Football = 'Football',
    Archery = 'Archery',
    Climbing = 'Climbing'
}

export enum ViewMode {
    ACADEMY = 'ACADEMY',
    ATHLETE = 'ATHLETE'
}

export interface BodyComposition {
    date: string;
    weightKg: number;
    bodyFatPercent: number;
}

export interface PerformanceMetric {
    date: string;
    // Football
    sprint40m?: number;
    enduranceScore?: number;
    // Archery
    accuracyPercent?: number;
    stabilityIndex?: number;
    // Climbing
    maxRouteGrade?: number;
    gripStrengthKg?: number;
}

export interface Athlete {
    id: string;
    academy: Academy;
    name: string;
    age: number;
    bodyComposition: BodyComposition[];
    performance: PerformanceMetric[];
}

export interface FilterState {
    academy: Academy | 'All';
    athleteId: string | 'All';
    dateRange: [string, string]; // ISO dates [start, end]
}

export interface KPIStats {
    avgWeight: number;
    avgBodyFat: number;
    latestPerformance: number;
    trendDelta: number;
}
