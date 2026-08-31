import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../ui/Card.jsx';
import { Button } from '../ui/Button.jsx';

export function QuickActions({ actions = [], title = "Quick Actions" }) {
  return (
    <Card className="p-6 space-y-4">
      <h2 className="text-lg font-bold text-white">{title}</h2>
      <div className={`grid grid-cols-2 sm:grid-cols-${Math.min(actions.length, 5)} gap-3`}>
        {actions.map((action, idx) => (
          <Link key={idx} to={action.path} className="w-full">
            <Button variant="secondary" size="sm" className="w-full">
              {action.label}
            </Button>
          </Link>
        ))}
      </div>
    </Card>
  );
}

export default QuickActions;
