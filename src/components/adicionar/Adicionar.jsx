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
    <section className={styles.add}>
      <h1>Adicionar Ensaio</h1>

      <form className={styles.add__form}>

        <div>
          <label htmlFor="name">Nome do ensaio</label>
          <input type="text" name="name" id="name" />
        </div>

        <div>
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
            onChange={handleSubmit}
          />
          {preview && (
            <img
              src={preview}
              alt="Prévia da image"
              style={{ maxWidth: "250px", display: "block", marginTop: "12px" }}
            />
          )}
        </div>

        <button type="submit">Enviar</button>

      </form>


    </section>
  )
}

export default Adicionar