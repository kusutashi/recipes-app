export default function Loader({ text = 'Завантаження...' }) {
  return (
    <div className="has-text-centered my-6">
      <button className="button is-warning is-loading is-large is-ghost" aria-label="Завантаження" />
      <p className="has-text-grey mt-2">{text}</p>
    </div>
  )
}
