import React from 'react';
import {
  Bell,
  Clock,
  Compass,
  Crown,
  Dices,
  Droplet,
  Flame,
  Lock,
  Moon,
  Shield,
  Sparkles,
  Star,
  Sun,
  Sword,
  Zap,
} from 'lucide-react';
import type { RelicDef } from '../game/gameSystems';

export function RelicIcon({
  iconKey,
  className = 'w-4 h-4',
  style,
}: {
  iconKey: RelicDef['iconKey'];
  className?: string;
  style?: React.CSSProperties;
}) {
  switch (iconKey) {
    case 'sun':
      return <Sun className={className} style={style} />;
    case 'clock':
      return <Clock className={className} style={style} />;
    case 'droplet':
      return <Droplet className={className} style={style} />;
    case 'shield':
      return <Shield className={className} style={style} />;
    case 'sword':
      return <Sword className={className} style={style} />;
    case 'dice':
      return <Dices className={className} style={style} />;
    case 'zap':
      return <Zap className={className} style={style} />;
    case 'flame':
      return <Flame className={className} style={style} />;
    case 'crown':
      return <Crown className={className} style={style} />;
    case 'moon':
      return <Moon className={className} style={style} />;
    case 'sparkles':
      return <Sparkles className={className} style={style} />;
    case 'compass':
      return <Compass className={className} style={style} />;
    case 'lock':
      return <Lock className={className} style={style} />;
    case 'star':
      return <Star className={className} style={style} />;
    case 'bell':
      return <Bell className={className} style={style} />;
  }
}

export const RARITY_LABELS_TR: Record<RelicDef['rarity'], string> = {
  common: 'Sıradan',
  rare: 'Nadir',
  mythic: 'Efsanevi',
};
