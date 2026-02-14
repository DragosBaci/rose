import { useState, useEffect } from 'react';
import FloatingHearts from '../FloatingHearts';
import './Rose.css';

const Rose = () => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    const toggleOpen = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className={`relative flex flex-col items-center h-screen justify-end pb-32 overflow-hidden w-full`}>
            {/* Background elements */}
            <FloatingHearts />

            <div className={`rose-container ${isOpen ? 'open' : ''}`} onClick={toggleOpen}>
                <div className="glow"></div>

                <div className="flower">
                    {/* Outer Petals with dew drops */}
                    <div className="petal">
                        <div className="dew-drop w-1 h-1 top-4 left-4"></div>
                    </div>
                    <div className="petal"></div>
                    <div className="petal">
                        <div className="dew-drop w-1.5 h-1.5 top-6 right-3"></div>
                    </div>

                    {/* Middle Petals */}
                    <div className="petal"></div>
                    <div className="petal"></div>
                    <div className="petal"></div>

                    {/* Inner Petals */}
                    <div className="petal"></div>
                    <div className="petal"></div>
                    <div className="petal"></div>

                    <div className="center-bud"></div>
                </div>

                <div className="stem"></div>
                <div className="leaf left"></div>
                <div className="leaf right"></div>

                <div className="text-container" style={{ top: '-150px' }}>
                    <h1 className="font-serif text-3xl text-rose-200 mb-2 drop-shadow-md tracking-widest uppercase opacity-80">
                        Happy Valentine's Day
                    </h1>
                    <h2 className="font-cursive text-7xl md:text-8xl text-rose-50 drop-shadow-[0_2px_4px_rgba(255,0,0,0.3)] animate-pulse">
                        Ioana
                    </h2>
                </div>
            </div>

            <p className={`fixed bottom-8 text-rose-300/40 text-sm font-serif tracking-widest transition-opacity duration-1000 ${isOpen ? 'opacity-0' : 'opacity-100'}`}>
                {isOpen ? "" : "Click to bloom"}
            </p>
        </div>
    );
};

export default Rose;
