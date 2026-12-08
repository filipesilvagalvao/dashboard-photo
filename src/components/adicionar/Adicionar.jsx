import styles from "./Adicionar.module.css"
import { useEffect, useState } from "react";

function Adicionar() {
  //State para armazenar os arquivos que logo será empacotado para ser enviado para o servidor
  const [photos, setPhotos] = useState([]);

  //State para armazenar urls temporárias para exibir um preview de imagens selecionadas
  const [previews, setPreviews] = useState([]);

  const handleImages = (event) => {

    const selectedFile = Array.from(event.target.files);

    if (!selectedFile.length) return;

    setPhotos((prevPhotos) => [
      ...prevPhotos,
      ...selectedFile
    ])

    event.target.value = "";

  }

  useEffect(() => {
    const urls = photos.map((photo) =>
      URL.createObjectURL(photo)
    );

    setPreviews(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [photos]);

  return (
    <section className={styles.add}>
      <h1>Adicionar Ensaio</h1>

      <form className={styles.add__form}>

        <div className={styles.add__name}>
          <label htmlFor="name">Nome do ensaio</label>
          <input type="text" name="name" id="name" />
        </div>

        <div className={styles.add__category}>
          <label htmlFor="categoria">Categoria:</label>

          <select id="categoria" name="categoria">
            <option value="">Selecione uma categoria</option>
            <option value="feminino">Feminino</option>
            <option value="masculino">Masculino</option>
            <option value="casal">Casal</option>
            <option value="gestante">Gestante</option>
          </select>
        </div>

        <div className={styles.add__images}>

          <input
            type="file"
            accept="image/png, image/jpeg, image/webp"
            multiple
            onChange={handleImages}
          />

          <div className={styles.add__previews}>
            {previews.map((url, index) => (
              <div className={styles.add__preview} key={url}>
                <img
                  src={url}
                  alt={`Fotografia ${index + 1}`}
                />
              </div>
            ))}
          </div>
        </div>

        <button type="submit" className={styles.add__send}>Enviar</button>

      </form>


    </section>
  )
}

export default Adicionar