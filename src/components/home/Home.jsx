import Graphic from "../graphic/Graphic"
import styles from "./Home.module.css"

function Home() {
  return (
    <section className={styles.home}>
      <h1>Olá Filipe!</h1>
      <div className={styles.home__container}>

        <div className={styles.home__CategoriesPhotos}>
          <h2 className={styles.home__CategoriesPhotosTitle}>categorias cadastradas</h2>
          <ul className={styles.home__CategoriesPhotosList}>
            <li>Feminino</li>
            <li>Masculino</li>
            <li>Casal</li>
            <li>Gestante</li>
            <li>Profissional</li>
          </ul>
        </div>

        <div className={styles.home__qtdPhotos}>
          <h2>Ensaios feitos esse ano</h2>
          <Graphic data={[
            { name: 'Feminino', value: 15 },
            { name: 'Masculino', value: 5 },
            { name: 'Casal', value: 8 },
            { name: 'Gestante', value: 3 },
            { name: 'Profissional', value: 2 },
          ]} />
        </div>
      </div>
    </section>
  )
}

export default Home