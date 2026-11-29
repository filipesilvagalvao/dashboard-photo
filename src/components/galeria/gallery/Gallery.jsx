import styles from "./Gallery.module.css";

function Gallery({ props = [], altPrefix = "Ensaio fotográfico" }) {
    const photos = Array.isArray(props) ? props : [];

    return (
        <div className={styles.gallery}>
            <div className={styles.grid}>
                {photos.map((img, index) => {
                    const src =
                        typeof img === "string"
                            ? img
                            : img?.src || img?.url || "";

                    return (
                        <img
                            key={`${src}-${index}`}
                            src={src}
                            alt={`${altPrefix} - foto ${index + 1}`}
                            className={styles.gallery__img}
                            loading="lazy"
                            decoding="async"
                        />
                    );
                })}
            </div>
        </div>
    );
}

export default Gallery;