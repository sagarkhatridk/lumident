import photos from '../../scripts/photos.json'
import { Img } from '../components/Img'
import { PageHead } from '../components/Shared'

export default function Credits() {
  return (
    <>
      <PageHead title="Image credits" lead="Every photograph is used under the Pexels licence. The people pictured are models. They are not patients or staff, and they have not endorsed this concept." />
      <ul className="wrap grid grid-cols-2 gap-x-4 gap-y-8 pb-(--section) sm:grid-cols-3 md:gap-x-6 lg:grid-cols-5">
        {Object.entries(photos).map(([name, p]) => (
          <li key={name}>
            <div className="aspect-square overflow-clip"><Img name={name} alt="" sizes="(min-width: 1024px) 18vw, 45vw" /></div>
            <a href={`https://www.pexels.com/photo/${p.slug}-${p.id}/`} target="_blank" rel="noreferrer" className="mt-2 inline-block py-1 text-[0.9375rem] leading-snug underline underline-offset-4 hover:text-sage">{p.by}<span className="sr-only">, on Pexels (opens in a new tab)</span></a>
          </li>
        ))}
      </ul>
    </>
  )
}
