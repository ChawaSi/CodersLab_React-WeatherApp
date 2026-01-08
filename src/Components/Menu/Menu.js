import React from 'react';
import './Menu.css';

const Menu = (props) => {
    const {items} = props;
    return (
        <nav className="nav">
            <ul className="nav__list">
                {items.map((item, i) => (
                    <a href={item.link} className="nav__list-item" key={i}>
                        <li>{item.name}</li>
                    </a>
                ) )}
            </ul>
        </nav>
    )
}

export default Menu;