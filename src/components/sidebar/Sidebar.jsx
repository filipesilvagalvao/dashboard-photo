import styles from "./Sidebar.module.css"
import { Link } from "react-router-dom"

function Sidebar() {
    return (
        <aside className={styles.sidebar}>
            <div className={styles.sidebar__logo}>
                <h2>Photo<span>Space</span></h2>
            </div>

            <nav className={styles.sidebar__nav}>
                <Link to="/" >Visão geral</Link>
                <Link to="/galeria-de-fotos">Galeria de fotos</Link>
                <Link to="/adicionar-ensaio">Adicionar Ensaio</Link>
            </nav>

            <div className={styles.sidebar__footer}>
                <Link to="/configuracoes">Configurações</Link>
            </div>
        </aside>
    )
}

export default Sidebar