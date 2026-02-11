import { Academy, Athlete, BodyComposition, PerformanceMetric } from './types';

const MONTHS = [
    '2024-01-01',
    '2024-02-01',
    '2024-03-01',
    '2024-04-01',
    '2024-05-01',
    '2024-06-01'
];

const NAMES = [
    'Liam', 'Noah', 'Oliver', 'James', 'Elijah', 'William', 'Henry', 'Lucas', 'Benjamin', 'Theodore',
    'Mateo', 'Levi', 'Sebastian', 'Daniel', 'Jack', 'Wyatt', 'Alexander', 'Owen', 'Asher', 'Samuel',
    'Ethan', 'Leo', 'Jackson', 'Mason', 'Ezra', 'John', 'Hudson', 'Luca', 'Aiden', 'Joseph',
    'David', 'Jacob', 'Logan', 'Luke', 'Julian', 'Gabriel', 'Grayson', 'Wyatt', 'Maverick', 'Dylan',
    'Olivia', 'Emma', 'Charlotte', 'Amelia', 'Sophia', 'Mia', 'Isabella', 'Ava', 'Evelyn', 'Luna',
    'Harper', 'Sofia', 'Scarlett', 'Eleanor', 'Hazel', 'Maya', 'Elizabeth', 'Aria', 'Penelope', 'Mila'
];

export function generateAthletes(): Athlete[] {
    const athletes: Athlete[] = [];

    for (let i = 0; i < 1000; i++) {
        let academy: Academy;
        if (i < 400) academy = Academy.Football;
        else if (i < 700) academy = Academy.Archery;
        else academy = Academy.Climbing;

        const nameIndex = i % NAMES.length;
        const surnameIndex = (i * 7) % NAMES.length;
        const name = `${NAMES[nameIndex]} ${NAMES[surnameIndex]}`;
        const age = 18 + (i % 15);

        const bodyComposition: BodyComposition[] = MONTHS.map((date, monthIndex) => ({
            date,
            weightKg: Number((60 + i * 0.02 + monthIndex * 0.1).toFixed(2)),
            bodyFatPercent: Number((10 + (i % 12) * 0.3 + (monthIndex % 3) * 0.1).toFixed(2))
        }));

        const performance: PerformanceMetric[] = MONTHS.map((date, monthIndex) => {
            const metric: PerformanceMetric = { date };

            if (academy === Academy.Football) {
                metric.sprint40m = Number((4.5 + (i % 10) * 0.05 - monthIndex * 0.02).toFixed(2));
                metric.enduranceScore = Number((70 + (i % 30) + monthIndex * 1.5).toFixed(2));
            } else if (academy === Academy.Archery) {
                metric.accuracyPercent = Number((85 + (i % 15) * 0.5 + monthIndex * 0.2).toFixed(2));
                metric.stabilityIndex = Number((90 - (i % 10) * 0.8 + monthIndex * 0.5).toFixed(2));
            } else {
                metric.maxRouteGrade = Number((6.0 + (i % 20) * 0.1 + monthIndex * 0.05).toFixed(2));
                metric.gripStrengthKg = Number((40 + (i % 40) * 0.2 + monthIndex * 0.3).toFixed(2));
            }

            return metric;
        });

        athletes.push({
            id: `ath-${String(i).padStart(4, '0')}`,
            academy,
            name,
            age,
            bodyComposition,
            performance
        });
    }

    return athletes;
}

export const SOURCE_DATASET = Object.freeze(generateAthletes());
