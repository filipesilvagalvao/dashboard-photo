import styles from "./Adicionar.module.css"
import { useState } from "react";

function Adicionar() {
  //State para armazenar o arquivo que logo será empacotado para ser enviado para o servidor
  const [file, setFile] = useState(null);
  //State para armazenar uma url temporária para exibir um preview de uma imagem selecionada
  const [preview, setPreview] = useState(null);

  const handleSubmit = (event) => {

    event.preventDefault();

    const selectedFile = event.target.files[0] || null;

    if (!selectedFile) return;

    setFile(selectedFile)

    //O trecho abaixo gera uma imagemUrl e coloca no state preview
    const imageURL = URL.createObjectURL(selectedFile);
    setPreview(imageURL);

  }

  return (
    <section className={styles.categories}>
      <h1>Adicionar Ensaio</h1>

      <form>

        <input
          type="file"
          accept="image/png, image/jpeg, image/webp"
          onChange={handleSubmit}
        />

        <button type="submit">Enviar</button>

      </form>

      {preview && (
        <img
          src={preview}
          alt="Prévia da image"
          style={{ maxWidth: "250px", display: "block", marginTop: "12px" }}
        />
      )}
    </section>
  )
}

export default Adicionar