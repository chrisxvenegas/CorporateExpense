interface FeedbackOverlayProps {
  isCorrect: boolean;
  onComplete: () => void;
}

export function FeedbackOverlay({ isCorrect, onComplete }: FeedbackOverlayProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-40 animate-fade-in">
      <div
        className={`border-4 px-8 py-6 pixel-corners ${
          isCorrect
            ? 'bg-green-600 border-green-900 text-white'
            : 'bg-red-600 border-red-900 text-white'
        }`}
        onAnimationEnd={onComplete}
      >
        <div className="pixel-text text-lg text-center">
          {isCorrect ? 'CORRECT' : 'POLICY VIOLATION'}
        </div>
      </div>
    </div>
  );
}
