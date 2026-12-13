import Notification from "../notification/Notification";
import styles from "./Adicionar.module.css"
import { useEffect, useState } from "react";

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

/*
13/12/2026
-Analisar o código, estudá-lo e anotar sobre
*/

function Adicionar() {
  //State para armazenar os arquivos que logo será empacotado para ser enviado para o servidor
  const [photos, setPhotos] = useState([]);

  //State para armazenar urls temporárias para exibir um preview de imagens selecionadas
  const [previews, setPreviews] = useState([]);

  //State para colocar o estado do processo de envio
  const [notification, setNotification] = useState(null);

  const handleImages = (event) => {

    const selectedFile = Array.from(event.target.files);

    if (!selectedFile.length) return;

    setPhotos((prevPhotos) => [
      ...prevPhotos,
      ...selectedFile
    ])

    event.target.value = "";

  }

  const handleRemoveImage = (index) => {
    setPhotos((prevPhotos) =>
      prevPhotos.filter((_, i) => i !== index)
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.target;

    const nome = form.elements.name.value;
    const descricao = form.elements.description.value;
    const categoria = form.elements.categoria.value;

    try {

      setNotification({
        type: "loading",
        message: "Enviando imagens, aguarde..."
      });

      // 1. Enviar as imagens para o Cloudinary

      const uploadedImages = await Promise.all(
        photos.map(async (photo) => {
          const imageData = new FormData();

          imageData.append("file", photo);
          imageData.append("upload_preset", uploadPreset);

          const response = await fetch(
            `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
            {
              method: "POST",
              body: imageData
            }
          );

          if (!response.ok) {
            throw new Error("Erro ao enviar imagem.");
          }

          const data = await response.json();

          return data.secure_url;
        })
      );

      // 2. Montar os dados do ensaio

      const ensaio = {
        nome,
        descricao,
        categoria,
        fotos: uploadedImages
      };

      // 3. Exibir os dados no console

      console.log(ensaio);

      // 4. Limpar formulário após sucesso

      form.reset();
      setPhotos([]);

      setNotification({
        type: "success",
        message: "Ensaio enviado com sucesso!"
      });

    } catch (error) {
      console.error("Erro:", error);

      setNotification({
        type: "error",
        message: "Erro ao enviar as imagens. Tente novamente."
      });
    }
  };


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
    <section className={styles.add} onSubmit={handleSubmit}>
      <h1>Adicionar Ensaio</h1>

      <form className={styles.add__form}>
        {notification && (
          <Notification
            type={notification.type}
            message={notification.message}
          />
        )}

        <div className={styles.add__name}>
          <label htmlFor="name">Nome do ensaio</label>
          <input type="text" name="name" id="name" required />
        </div>

        <div className={styles.add__description}>
          <textarea
            name="description"
            id="description"
            rows={5}
            placeholder="Digite algo sobre o ensaio..."
            required
          />
        </div>

        <div className={styles.add__category}>
          <label htmlFor="categoria">Categoria:</label>

          <select id="categoria" name="categoria" required>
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

                <button
                  type="button"
                  onClick={() => handleRemoveImage(index)}
                  className={styles.add__remove}
                  aria-label={`Remover fotografia ${index + 1}`}
                >
                  ×
                </button>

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