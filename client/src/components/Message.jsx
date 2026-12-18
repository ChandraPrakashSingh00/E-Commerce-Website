export default function Message({ title, children, action }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-20 text-center">
      <h1 className="text-4xl font-extrabold text-balance">{title}</h1>
      {children && <p className="mt-2 text-muted">{children}</p>}
      <div className="mt-6">{action}</div>
    </div>
  )
}
