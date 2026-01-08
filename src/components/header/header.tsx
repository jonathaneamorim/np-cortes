"use client"

import styles from '@/components/header/header.module.css';
import Image from 'next/image';

export default function header() {

    function handleClick() {
        const menubar = document.querySelector("#menubar");
        menubar?.classList.toggle('active');
    }

    return (
        <header className={styles.header}>

            <div className={styles.header__nav__title}>
                <h1 className={styles.title}>NPCortes</h1>
                <Image
                    src="/iconTesoura.svg"
                    width={30}
                    height={30}
                    alt="icone de tesoura"
                />
            </div>

            <div className={styles.header__icon_nav} onClick={handleClick}>
                    <span className={styles.header__nav__icon_item}></span>
                    <span className={styles.header__nav__icon_item}></span>
                    <span className={styles.header__nav__icon_item}></span>
            </div>

            <nav id='menubar' className={styles.header__navbar}>
                <ul className={styles.menuItens}>
                    <li><a href="#Home">Home</a></li>
                    <li>Serviços</li>
                    <li>Horarios</li>
                    <li>Localização</li>
                    <li>Contato</li>
                </ul>
            </nav>
        </header>
    );
}