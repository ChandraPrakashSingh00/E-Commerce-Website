// The category's photo, filling its parent, darkened so white text is easy to
// read on it. The parent must be `relative` and `overflow-hidden`.
export default function CategoryPhoto({ category, lazy, className = '' }) {
  const { photo, position } = category

  return (
    <>
      <picture>
        <source
          media="(max-width: 639px)"
          srcSet={`/banners/${photo}-mobile.webp`}
        />
        <img
          src={`/banners/${photo}.webp`}
          alt=""
          loading={lazy ? 'lazy' : 'eager'}
          className={`absolute inset-0 size-full object-cover ${position} ${className}`}
        />
      </picture>
      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/45 to-black/10 sm:bg-linear-to-r sm:from-black/80 sm:via-black/45 sm:to-transparent" />
    </>
  )
}
