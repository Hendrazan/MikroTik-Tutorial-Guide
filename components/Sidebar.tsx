import React, { useState, useMemo, useEffect } from 'react';
import type { MenuItem } from '../types';

interface SidebarItemProps {
  item: MenuItem;
  selectedMenu: MenuItem | null;
  onMenuSelect: (menuItem: MenuItem) => void;
  level: number;
  isExpanded: boolean;
  onToggleExpand: (itemName: string) => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ item, selectedMenu, onMenuSelect, level, isExpanded, onToggleExpand }) => {
  const hasChildren = item.children && item.children.length > 0;

  const handleSelect = () => {
    if (hasChildren) {
      onToggleExpand(item.name);
    }
    // Hanya pilih menu yang tidak punya anak atau menu induk saat diklik
    if (!hasChildren || selectedMenu?.name !== item.name) {
      onMenuSelect(item);
    }
  };
  
  const handleChildSelect = (childItem: MenuItem) => {
    onMenuSelect(childItem);
  }

  return (
    <>
      <li>
        <button
          onClick={handleSelect}
          className={`w-full flex items-center text-left py-2.5 text-sm transition-colors duration-200 ease-in-out ${
            selectedMenu?.name === item.name ? 'bg-white/20' : 'hover:bg-white/10'
          }`}
          style={{ paddingLeft: `${1 + level * 1.5}rem` }}
          aria-expanded={hasChildren ? isExpanded : undefined}
        >
          <item.icon className="w-5 h-5 mr-3 shrink-0" />
          <span className="flex-1">{item.name}</span>
          {hasChildren && (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-4 w-4 mr-2 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          )}
        </button>
      </li>
      {hasChildren && isExpanded && (
        <ul className="bg-black/10">
          {item.children?.map((child) => (
            <li key={child.name}>
               <button
                  onClick={() => handleChildSelect(child)}
                  className={`w-full flex items-center text-left py-2.5 text-sm transition-colors duration-200 ease-in-out ${
                    selectedMenu?.name === child.name ? 'bg-white/20' : 'hover:bg-white/10'
                  }`}
                  style={{ paddingLeft: `${1 + (level + 1) * 1.5}rem` }}
                >
                  <child.icon className="w-5 h-5 mr-3 shrink-0 opacity-70" />
                  <span className="flex-1">{child.name}</span>
                </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
};


interface SidebarProps {
  menuItems: MenuItem[];
  selectedMenu: MenuItem | null;
  onMenuSelect: (menuItem: MenuItem) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ menuItems, selectedMenu, onMenuSelect, isOpen }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const handleToggleExpand = (itemName: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemName)) {
        newSet.delete(itemName);
      } else {
        newSet.add(itemName);
      }
      return newSet;
    });
  };
  
  const { filteredMenuItems, newExpandedItems } = useMemo(() => {
    if (!searchTerm.trim()) {
      return { filteredMenuItems: menuItems, newExpandedItems: new Set<string>() };
    }
    
    const lowerCaseSearch = searchTerm.toLowerCase();
    const newExpanded = new Set<string>();

    function filter(items: MenuItem[]): MenuItem[] {
      return items.reduce((acc, item) => {
        const matchingChildren = item.children ? filter(item.children) : [];
        const selfMatches = item.name.toLowerCase().includes(lowerCaseSearch);

        if (selfMatches || matchingChildren.length > 0) {
          if (matchingChildren.length > 0) {
            newExpanded.add(item.name); // Automatically expand parent
          }
          acc.push({ ...item, children: matchingChildren });
        }
        return acc;
      }, [] as MenuItem[]);
    }
    
    return { filteredMenuItems: filter(menuItems), newExpandedItems: newExpanded };
  }, [searchTerm, menuItems]);

  useEffect(() => {
    if (searchTerm.trim()) {
      setExpandedItems(newExpandedItems);
    } else {
      setExpandedItems(new Set());
    }
  }, [searchTerm, newExpandedItems]);


  return (
    <aside className={`w-72 bg-[#3d51a1] text-white flex flex-col shadow-lg fixed h-full z-20 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <h1 className="text-xl font-bold">MikroTik Guide</h1>
      </div>
      <div className="p-2">
        <input 
          type="text"
          placeholder="Cari menu..."
          className="w-full bg-white/10 border-white/20 border rounded-md py-1.5 px-3 text-sm placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <nav className="flex-1 overflow-y-auto pb-4">
        <ul>
          {filteredMenuItems.map((item) => (
            <SidebarItem
              key={item.name}
              item={item}
              selectedMenu={selectedMenu}
              onMenuSelect={onMenuSelect}
              level={0}
              isExpanded={expandedItems.has(item.name)}
              onToggleExpand={handleToggleExpand}
            />
          ))}
        </ul>
      </nav>
    </aside>
  );
};