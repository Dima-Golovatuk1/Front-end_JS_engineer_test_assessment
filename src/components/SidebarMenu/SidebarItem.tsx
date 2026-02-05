import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface Nav {
    title: string;
    link: string | Nav[];
}

interface Props {
    item: Nav;
    depth?: number;
}

export const SidebarItem = ({ item, depth = 0 }: Props) => {
    const [isOpen, setIsOpen] = useState(false);
    const isNested = Array.isArray(item.link);

    return (
        <li className="sidebar-item-container">
            {isNested ? (
                <div className="sidebar-group">
                    <div
                        className="sidebar-trigger"
                        onClick={() => setIsOpen(!isOpen)}
                        style={{ paddingLeft: `${depth * 20 + 20}px` }}
                    >
                        <span>{item.title}</span>
                        {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                    </div>
                    {isNested && isOpen && (
                        <ul className="sidebar-submenu">
                            {Array.isArray(item.link) ? (
                                item.link.map((subItem, index) => (
                                    <SidebarItem key={index} item={subItem} depth={depth + 1} />
                                ))
                            ) : null}
                        </ul>
                    )}
                </div>
            ) : (
                <Link
                    to={item.link as string}
                    className="sidebar-link"
                    style={{ paddingLeft: `${depth * 20 + 20}px` }}
                >
                    {item.title}
                </Link>
            )}
        </li>
    );
};