import { useEffect, useState } from 'react';

const FloatingHearts = () => {
    const [hearts, setHearts] = useState<{ id: number; left: number; duration: number; delay: number; size: number }[]>([]);

    useEffect(() => {
        // Create initial batch of hearts
        const heartCount = 20;
        const newHearts = Array.from({ length: heartCount }).map((_, i) => ({
            id: i,
            left: Math.random() * 100,
            duration: 15 + Math.random() * 20,
            delay: Math.random() * 20,
            size: 10 + Math.random() * 20,
        }));
        setHearts(newHearts);
    }, []);

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            {hearts.map((heart) => (
                <div
                    key={heart.id}
                    className="absolute bottom-[-50px] text-rose-500/20 animate-float-up"
                    style={{
                        left: `${heart.left}%`,
                        fontSize: `${heart.size}px`,
                        animationDuration: `${heart.duration}s`,
                        animationDelay: `${heart.delay}s`,
                    }}
                >
                    ❤️
                </div>
            ))}
            <style>{`
        @keyframes float-up {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.5; }
          100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }
        .animate-float-up {
          animation: float-up linear infinite;
        }
      `}</style>
        </div>
    );
};

export default FloatingHearts;
