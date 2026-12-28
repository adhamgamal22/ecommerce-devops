export function Button({ className = '', variant, size, ...props }) {
  return <button className={`px-4 py-2 rounded border ${className}`} {...props} />
}
