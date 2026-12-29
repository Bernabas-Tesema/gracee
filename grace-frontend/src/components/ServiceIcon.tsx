import React from 'react';
import {
  BookOpen,
  BrainCircuit,
  Building2,
  Code2,
  Languages,
  Layers,
  Megaphone,
  MonitorSmartphone,
  Palette,
  Server,
  Truck,
  Video,
  Workflow,
} from 'lucide-react';

interface ServiceIconProps {
  name?: string;
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({
  name = 'Code2',
  className = 'w-6 h-6',
}) => {
  switch (name) {
    case 'Code2':
      return <Code2 className={className} />;
    case 'BrainCircuit':
      return <BrainCircuit className={className} />;
    case 'Server':
      return <Server className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Workflow':
      return <Workflow className={className} />;
    case 'Truck':
      return <Truck className={className} />;
    case 'MonitorSmartphone':
      return <MonitorSmartphone className={className} />;
    case 'Megaphone':
      return <Megaphone className={className} />;
    case 'BookOpen':
      return <BookOpen className={className} />;
    case 'Video':
      return <Video className={className} />;
    case 'Languages':
      return <Languages className={className} />;
    case 'Palette':
      return <Palette className={className} />;
    case 'Building2':
      return <Building2 className={className} />;
    default:
      return <Code2 className={className} />;
  }
};
