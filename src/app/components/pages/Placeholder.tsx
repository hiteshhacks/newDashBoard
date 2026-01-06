import { ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { motion } from 'motion/react';

interface PlaceholderProps {
  title: string;
  description: string;
  icon: string;
  onBack: () => void;
}

export function Placeholder({ title, description, icon, onBack }: PlaceholderProps) {
  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md"
      >
        <div className="text-8xl mb-6">{icon}</div>
        <h1 className="text-white mb-3">{title}</h1>
        <p className="text-gray-400 mb-6">{description}</p>
        <Button
          onClick={onBack}
          variant="outline"
          className="border-[#D4AF37] text-[#D4AF37]"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Go Back
        </Button>
      </motion.div>
    </div>
  );
}
