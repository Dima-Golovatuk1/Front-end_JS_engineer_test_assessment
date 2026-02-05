import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import './Toasts.css';

interface ToastProps {
    type?: 'success' | 'error' | 'warning' | 'info' | 'message';
    duration?: number;
    btnClose: boolean;
    title: string;
    text: string;
}

export const Toast = ({ type = "info", duration = 3000, btnClose = true, title, text }: ToastProps) => {
    const [isRendered, setIsRendered] = useState(true);
    const [animationState, setAnimationState] = useState<'open' | 'closing'>('open');

    const startClosing = () => {
        setAnimationState('closing');
        setTimeout(() => {
            setIsRendered(false);
        }, 300);
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            startClosing();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration]);

    if (!isRendered) return null;

    return (
        <div className={`toast toast-${type} toast-anim-${animationState}`}>
            {btnClose && 
            <button className="toast-close-btn">
                <X
                    className="toast-close-svg"
                    size={20}
                    onClick={startClosing}
                />
            </button>}
            
            <h2 className="toast-title">{title}</h2>
            <p className="toast-text">{text}</p>
        </div>
    );
};