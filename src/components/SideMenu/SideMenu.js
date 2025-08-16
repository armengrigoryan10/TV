import React, { useState } from 'react';
import './SideMenu.css'

const SideMenu = () => {

    const [isOpen, setIsOpen] = useState(false);

    const menuItems = [
        { id: 1, icon: '/icons/Search.png', text: 'Search' },
        { id: 2, icon: '/icons/Home.png', text: 'Home' },
        { id: 3, icon: '/icons/TVShows.png', text: 'TV Shows' },
        { id: 4, icon: '/icons/Movies.png', text: 'Movies' },
        { id: 5, icon: '/icons/Genres.png', text: 'Genres' },
        { id: 6, icon: '/icons/WatchLater.png', text: 'Watch Later' },
    ];

    return (
        <>
            <div
                className={`sideMenu_overlay ${isOpen ? "open" : ""}`}
                onClick={() => setIsOpen(false)}
            ></div>

            <div
                className={`parent_sideMenu ${isOpen ? "open" : ""}`}
                onMouseEnter={() => setIsOpen(true)}
                onMouseLeave={() => setIsOpen(false)}
            >
                <div className="sideMenu">
                    <div className="profile">
                        <img src="/Daniel.jpg" alt=""/>
                        <span>Daniel</span>
                    </div>
                    <div className="sideMenu_items">
                        {menuItems.map(item => (
                            <div key={item.id} className={'sideMenu_item'}>
                                <img src={item.icon} alt=""/>
                                <span>{item.text}</span>
                            </div>
                        ))}
                    </div>
                    <div className="sideMenu_footer">
                        <span>Language</span>
                        <span>Get help</span>
                        <span>Exit</span>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SideMenu;
