import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../ui/Card.jsx';

export function ActivityFeed({ title = "Recent Activity Stream", items = [], viewAllPath = "/projects" }) {
  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-dark-800 pb-3">
        <h2 className="text-lg font-bold text-white">{title}</h2>
        {viewAllPath && (
          <Link to={viewAllPath} className="text-xs font-semibold text-indigo-400 hover:underline">
            View All
          </Link>
        )}
      </div>
      <div className="space-y-3">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-center gap-4 p-3.5 bg-dark-950/60 rounded-xl border border-dark-800/80">
              {Icon && (
                <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-lg border border-indigo-500/20">
                  <Icon className="w-4 h-4" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{item.title}</p>
                <p className="text-xs text-dark-400">{item.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export default ActivityFeed;
