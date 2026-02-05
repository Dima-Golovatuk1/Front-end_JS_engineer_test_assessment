import { useState } from 'react';
import { Eye, EyeOff, X } from 'lucide-react';


export const Input = ({ type = 'text', clearable = false, ...props }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [value, setValue] = useState('');

    const currentType = (type === 'password') && showPassword ? 'text' : type;

    return (
        <div style={{ position: 'relative', display: 'flex', width: '300px' }}>
            <input
                {...props}
                type={currentType}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                style={{ width: '100%', height: '25px' }}
            />

            <div style={{ position: 'absolute', right: '10px', top: '5px', display: 'flex', gap: '5px' }}>
                {clearable && value && (
                    <X
                        size={20}
                        onClick={() => setValue('')}
                        style={{ cursor: 'pointer' }} 
                    />
                )}

                {(type === 'password') && (
                    <div 
                    onClick={() => setShowPassword(!showPassword)} 
                    style={{ cursor: 'pointer' }}>
                        {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                    </div>
                )}
            </div>
        </div>
    );
};