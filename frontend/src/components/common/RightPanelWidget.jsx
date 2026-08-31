import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../ui/Card.jsx';
import { Button } from '../ui/Button.jsx';
import { CheckCircle2, Circle } from 'lucide-react';

export function ProfileStrengthWidget({ title = "Profile Strength", progress = 75, items = [], buttonText = "Complete Profile", buttonPath = "/profile" }) {
  return (
    <Card className="p-6 space-y-5">
      <h3 className="text-lg font-bold text-white">{title}</h3>
      
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-semibold">
          <span className="text-dark-300">Completion</span>
          <span className="text-emerald-400">{progress}%</span>
        </div>
        <div className="w-full h-2 bg-dark-950 rounded-full overflow-hidden border border-dark-800">
          <div className="h-full bg-gradient-to-r from-emerald-500 to-indigo-500 transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="space-y-2.5 text-xs">
        {items.map((item, idx) => (
          <div key={idx} className={`flex items-center gap-2 ${item.done ? 'text-dark-200' : 'text-dark-400'}`}>
            {item.done ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <Circle className="w-4 h-4 text-amber-400" />
            )}
            <span>{item.text}</span>
          </div>
        ))}
      </div>

      {buttonText && buttonPath && (
        <Link to={buttonPath}>
          <Button variant="primary" size="sm" className="w-full mt-2">
            {buttonText}
          </Button>
        </Link>
      )}
    </Card>
  );
}

export default ProfileStrengthWidget;
