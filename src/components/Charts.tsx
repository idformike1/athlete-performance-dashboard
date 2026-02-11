import React from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Legend
} from 'recharts';
import { sanitizeChartData } from '../engine/aggregation';

interface ChartsProps {
    trendData: any[];
    comparisonData?: any[];
    viewMode: 'ACADEMY' | 'ATHLETE';
}

export const Charts: React.FC<ChartsProps> = ({ trendData, comparisonData, viewMode }) => {
    const sanitizedTrend = sanitizeChartData(trendData);
    const sanitizedComp = comparisonData ? sanitizeChartData(comparisonData) : [];

    return (
        <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-[350px]">
                    <h3 className="text-sm font-semibold text-muted mb-6 uppercase tracking-wider">Body Composition Trend</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={sanitizedTrend}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Legend verticalAlign="top" height={36} />
                            <Line type="monotone" dataKey="weight" name="Weight (kg)" stroke="#1F3A8A" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="fat" name="Body Fat (%)" stroke="#15803D" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-[350px]">
                    <h3 className="text-sm font-semibold text-muted mb-6 uppercase tracking-wider">Performance Trend</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={sanitizedTrend}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Legend verticalAlign="top" height={36} />
                            <Line type="monotone" dataKey="performance" name="Perf Score" stroke="#F97316" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {viewMode === 'ACADEMY' && sanitizedComp.length > 0 && (
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-[450px]">
                    <h3 className="text-sm font-semibold text-muted mb-6 uppercase tracking-wider">Top 20 Athlete Comparison (Latest Perf)</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={sanitizedComp} layout="vertical" margin={{ left: 40, right: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                            <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                            <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#111827' }} width={120} />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Bar dataKey="value" name="Performance" fill="#1F3A8A" radius={[0, 4, 4, 0]} barSize={20} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
};
