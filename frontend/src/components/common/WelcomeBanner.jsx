import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button.jsx';
import { Badge } from '../ui/Badge.jsx';

export function WelcomeBanner({ title, subtitle, badgeText, actionText, actionLink, actionIcon: ActionIcon, avatarIcon: AvatarIcon }) {
  return (
    <div className="bg-gradient-to-r from-indigo-900/40 via-violet-900/30 to-dark-900 border border-indigo-500/20 p-8 rounded-2xl shadow-xl backdrop-blur-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="flex items-center gap-4">
        {AvatarIcon && (
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-indigo-500/25">
            <AvatarIcon className="w-8 h-8" />
          </div>
        )}
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-black text-white mb-1">{title} 👋</h1>
            {badgeText && <Badge variant="success" size="md">{badgeText}</Badge>}
          </div>
          <p className="text-sm text-dark-300">{subtitle}</p>
        </div>
      </div>
      {actionText && actionLink && (
        <Link to={actionLink}>
          <Button size="lg" icon={ActionIcon}>
            {actionText}
          </Button>
        </Link>
      )}
    </div>
  );
}

export default WelcomeBanner;
