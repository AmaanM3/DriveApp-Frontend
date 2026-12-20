import Hero from "../../components/Hero/Hero";
import FeatureCard from "../../components/FeatureCard/FeatureCard";
import styles from "./Home.module.css";

function Home() {
    return (
        <main className={styles.home}>
            <Hero />

            <section className={styles.benefits}>
                <div className={styles.benefit}>
                    <span className={styles.benefitIcon}>📅</span>
                    <div>
                        <h3>Fleksibel booking</h3>
                        <p>Vælg en tid, der passer dig</p>
                    </div>
                </div>

                <div className={styles.benefit}>
                    <span className={styles.benefitIcon}>🛡️</span>
                    <div>
                        <h3>Erfarne kørelærere</h3>
                        <p>Lær i dit eget tempo</p>
                    </div>
                </div>

                <div className={styles.benefit}>
                    <span className={styles.benefitIcon}>💬</span>
                    <div>
                        <h3>AI-køreassistent</h3>
                        <p>Få hjælp til teori og trafikregler</p>
                    </div>
                </div>
            </section>

            <section className={styles.features}>
                <h2>Kom godt i gang</h2>

                <div className={styles.featureGrid}>
                    <FeatureCard
                        title="Book en køretime"
                        description="Find din næste ledige tid"
                        path="/student/lessons"
                        instructorPath="/instructor/lessons"
                    />

                    <FeatureCard
                        title="Se dine bookinger"
                        description="Få overblik over dit køreforløb"
                        path="/student/bookings"
                        instructorPath="/instructor/bookings"
                    />

                    <FeatureCard
                        title="Spørg AI-assistenten"
                        description="Bliv klogere på trafik og teori"
                        path="/student/ai"
                        instructorPath="/instructor/dashboard"
                    />
                </div>
            </section>
        </main>
    );
}

export default Home;