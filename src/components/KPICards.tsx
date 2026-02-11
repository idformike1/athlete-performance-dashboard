import React from 'react';
import { TrendingUp, TrendingDown, Activity, User, Target, Zap } from 'lucide-react';
import { KPIStats } from '../data/types';

interface KPICardsProps {
    stats: KPIStats;
}

export const KPICards: React.FC<KPICardsProps> = ({ stats }) => {
    const cards = [
        {
            title: 'Avg Weight',
            value: `${stats.avgWeight.toFixed(1)} kg`,
            icon: User,
            color: 'text-primary',
            bg: 'bg-blue-50',
            caption: 'Mean body mass'
        },
        {
            title: 'Avg Body Fat',
            value: `${stats.avgBodyFat.toFixed(1)}%`,
            icon: Activity,
            color: 'text-success',
            bg: 'bg-green-50',
            caption: 'Mean adiposity'
        },
        {
            title: 'Performance',
            value: stats.latestPerformance.toFixed(1),
            icon: Zap,
            color: 'text-orange-500',
            bg: 'bg-orange-50',
            caption: 'Primary academy metric'
        },
        {
            title: 'Trend (Perf)',
            value: `${stats.trendDelta >= 0 ? '+' : ''}${stats.trendDelta.toFixed(1)}%`,
            icon: stats.trendDelta >= 0 ? TrendingUp : TrendingDown,
            color: stats.trendDelta >= 0 ? 'text-success' : 'text-danger',
            bg: stats.trendDelta >= 0 ? 'bg-green-50' : 'bg-red-50',
            caption: 'Month-over-month'
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cards.map((card, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-muted">{card.title}</span>
                        <div className={`${card.bg} p-2 rounded-lg`}>
                            <card.icon className={`w-5 h-5 ${card.color}`} />
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-2xl font-bold text-text">{card.value}</span>
                        <span className="text-xs text-muted mt-1">{card.caption}</span>
                    </div>
                </div>
            ))}
        </div>
    );
};
