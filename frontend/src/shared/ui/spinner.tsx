import './spinner.css'

export function Spinner() {
    return (
        <div className="spinner" role="status" aria-label="Загрузка">
            <div className="spinner__ring" />
        </div>
    )
}