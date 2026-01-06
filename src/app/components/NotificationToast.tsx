import { motion, AnimatePresence } from 'motion/react';
import { X, TrendingUp } from 'lucide-react';

interface NotificationToastProps {
  show: boolean;
  title: string;
  message: string;
  onClose: () => void;
}

export function NotificationToast({ show, title, message, onClose }: NotificationToastProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: -100, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -100, opacity: 0, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 500 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] w-[90%] max-w-md"
        >
          <div className="bg-[#121216]/95 backdrop-blur-xl border-l-4 border-[#D4AF37] rounded-xl shadow-2xl p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[rgba(212,175,55,0.2)] flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-white mb-1">{title}</h4>
                <p className="text-sm text-gray-400">{message}</p>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
