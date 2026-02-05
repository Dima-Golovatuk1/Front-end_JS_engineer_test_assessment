import { useState } from 'react';
import { X } from 'lucide-react';
import { SidebarItem } from './SidebarItem';
import type { Nav } from './SidebarItem';
import './SidebarMenu.css';

interface SidebarMenuProps {
    isOpen: boolean;
    links: Nav[];
}

export const SidebarMenu = ({ isOpen, links }: SidebarMenuProps) => {
    const [open, setOpen] = useState(isOpen);

    return (
        <>
            {!open && (
                <button className="open-btn" onClick={() => setOpen(true)}> Open Menu </button>
            )}

            <div
                className={`sidebar-overlay ${open ? 'active' : ''}`}
                onClick={() => setOpen(false)}
            />

            <aside className={`sidebar-container ${open ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <h2>Navigation</h2>
                    <button className="close-sidebar-btn" onClick={() => setOpen(false)}>
                        <X size={24} />
                    </button>
                </div>
                <nav className="sidebar-nav">
                    <ul>
                        {links.map((item, index) => (
                            <SidebarItem key={index} item={item} />
                        ))}
                    </ul>
                </nav>
            </aside>
        </>
    );
};