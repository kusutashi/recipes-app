export default function ErrorMessage({ message }) {
  return (
    <div className="notification is-danger is-light my-4">
      <p className="has-text-weight-semibold">Виникла помилка</p>
      <p>{message}</p>
    </div>
  )
}
