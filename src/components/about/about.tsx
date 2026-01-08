import styles from "@/components/about/about.module.css";

export default function About() {
    return (
        <section className={styles.about_section} id="home">
            <div className={styles.about_section__content}>
                <h1 className={styles.about_section__title}>Experimente um atendimento de qualidade, feito especialmente para você!</h1>
                <p className={styles.about_section__text}>Oferecemos serviços completos como, cortes de cabelo, barba, sobrancelhas, tranças nagô e manicure/pedicure.
                    Nosso ambiente é climatizado, proporcionando conforto e bem-estar durante todo o atendimento.
                    Contamos também com estacionamento exclusivo, garantindo praticidade e comodidade.</p>
                <div className={styles.buttonContactMe}>
                    <a href="">
                        Agende Agora
                        <img src="/arrowlink.svg" alt="Seta" />
                    </a>
                </div>
            </div>
        </section>
    );
}