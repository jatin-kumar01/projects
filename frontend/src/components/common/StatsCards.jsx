import React from 'react';
import { Card } from '../ui/Card.jsx';

export function StatsCards({ stats = [], columns = 'lg:grid-cols-4' }) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${columns} gap-6`}>
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <Card key={idx} className={`p-5 border ${stat.color} space-y-3`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-dark-400">{stat.label}</span>
              {Icon && (
                <div className="p-2 bg-dark-950/60 rounded-xl border border-dark-800">
                  <Icon className="w-5 h-5" />
                </div>
              )}
            </div>
            <div>
              <h3 className="text-2xl font-black text-white">{stat.value}</h3>
              {stat.change && <p className="text-xs font-medium mt-1 opacity-80">{stat.change}</p>}
            </div>
          </Card>
        );
      })}
    </div>
  );
}

export default StatsCards;
