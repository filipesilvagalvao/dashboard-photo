import styles from "./Notification.module.css"

function Notification({ type, message }) {

    return (
        <div className={`${styles.notification} ${styles[type]}`}>
            <p>{message}</p>
        </div>
    );
}

export default Notification;