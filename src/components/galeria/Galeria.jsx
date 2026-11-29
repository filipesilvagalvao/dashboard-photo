import styles from "./Galeria.module.css"
import Gallery from "./gallery/Gallery"
import essay from "../../utils/photos.js"
import { useState } from "react"

function Galeria() {

  const [data, setData] = useState(essay[0])

  return (
    <section className={styles.galery}>
      <h1>Galeria de fotos</h1>
      <div className={styles.galery__container}>
        <div>
          <button onClick={() => setData(essay[0])}>Feminino</button>
          <button onClick={() => setData(essay[1])}>Masculino</button>
          <button onClick={() => setData(essay[2])}>Casal</button>
          <button onClick={() => setData(essay[3])}>Gestante</button>
          <button onClick={() => setData(essay[4])}>Profissional</button>
        </div>
        <Gallery props={data.photos} altPrefix={data.title} />
      </div>
    </section>
  )
}

export default Galeria