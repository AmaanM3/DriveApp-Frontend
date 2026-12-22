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
                    <span className={styles.benefitIcon}>📋</span>
                    <div>
                        <h3>Personligt overblik</h3>
                        <p>Hold styr på dit køreforløb</p>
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
                        title="Min profil"
                        description="Se dine personlige oplysninger"
                        path="/student/profile"
                        instructorPath="/instructor/profile"
                    />
                </div>
            </section>
        </main>
    );
}

export default Home;