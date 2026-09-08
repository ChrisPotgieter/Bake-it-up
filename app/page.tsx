import Header from "./components/Sections/Header/Header";
import Hero from "./components/Sections/Hero/Hero";
import Contact from "./components/Sections/Contact/Contact";
import ComingSoon from "./components/Sections/ComingSoon/ComingSoon";

import styles from "./page.module.css";
import Orders from "./components/Sections/Orders/Orders";
import Footer from "./components/Sections/Footer/Footer";

export default function Home() {
  return (
       <main className={styles.main}>
      <Header />
      <Hero/>
      <Contact/>
      <Footer/>
    </main>
  );
}
