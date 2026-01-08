import styles from "@/components/services/services.module.css";

export default function Services() {
    return (
        <section className={styles.service_section}>
            <div>
                <h2>Conheça nossos serviços</h2>
            </div>

            <div className={styles.servicesContent}>
                <article>
                    <h2>Corte</h2>
                    <p>Social - Valor - 30 | Degradê - Valor - 35</p>
                </article>

                <article>
                    <h2>Barba</h2>
                    <p>Valor - 20</p>
                </article>
                <article>
                    <h2>Freestyle</h2>
                    <p>Simples - Valor - 5 | Elaborado - Valor 10</p>
                </article>
                <article>
                    <h2>Pigmentação</h2>
                    <p>Valor - 30</p>
                </article>
                <article>
                    <h2>Sombrancelha</h2>
                    <p>Valor - 10</p>
                </article>
                <article>
                    <h2>Nevou</h2>
                    <p>Valor - 170 (Corte incluso)</p>
                </article>
            </div>
        </section>
    );
}