import { useEffect } from 'react'
import { Couple } from '../components/Characters'
import { Bat, BlueRiceBowl, Book, FingerHeart, Pizza, Placard, Puppy } from '../components/Props'
import { Char } from '../components/StoryScenes'

// Hidden page (#/stickers) used to export transparent PNGs. Each sticker is a [data-sticker] box.
const S = ({ id, w = 300, children }: { id: string; w?: number; children: React.ReactNode }) =>
  <div data-sticker={id} className="relative p-6" style={{ width: w + 48 }}>{children}</div>

export default function Stickers() {
  useEffect(() => {
    const prev = [document.documentElement.style.background, document.body.style.background]
    document.documentElement.style.background = 'transparent'; document.body.style.background = 'transparent'
    return () => { document.documentElement.style.background = prev[0]; document.body.style.background = prev[1] }
  }, [])
  const green: [string, string] = ['#1f6b45', '#c0c6cc'], yellow: [string, string] = ['#f2c230', '#2a2a2a']
  return (
    <div className="flex flex-wrap items-end gap-4 p-4">
      <S id="hetansh-festive"><Char who="h" outfit="festive" /></S>
      <S id="hetansh-festive-wave"><Char who="h" outfit="festive" pose="wave" /></S>
      <S id="hetansh-casual-wave"><Char who="h" pose="wave" /></S>
      <S id="hetansh-reading"><Char who="h" pose="hold" prop={<Book className="w-24" />} at={[90, 62]} /></S>
      <S id="hetansh-pizza"><Char who="h" pose="hold" prop={<Pizza className="w-24" />} at={[92, 64]} /></S>
      <S id="hetansh-slytherin-scarf"><Char who="h" pose="wave" scarf={green} /></S>
      <S id="hetansh-cricket-18"><Char who="h" outfit="cricket" pose="hold" prop={<Bat className="w-12 -rotate-[35deg]" />} at={[94, 50]} /></S>

      <S id="shrishti-festive"><Char who="s" outfit="festive" /></S>
      <S id="shrishti-festive-wave"><Char who="s" outfit="festive" pose="wave" /></S>
      <S id="shrishti-casual-wave"><Char who="s" pose="wave" /></S>
      <S id="shrishti-finger-heart"><Char who="s" pose="heart" prop={<FingerHeart className="w-12" />} at={[82, 27]} /></S>
      <S id="shrishti-blue-rice"><Char who="s" pose="hold" prop={<BlueRiceBowl className="w-24" />} at={[92, 62]} /></S>
      <S id="shrishti-hufflepuff-scarf"><Char who="s" pose="wave" scarf={yellow} /></S>
      <S id="shrishti-cricket-18" w={340}><div className="pt-10"><Char who="s" outfit="cricket" pose="heart" prop={<Placard text="VIRAT 18 ❤" />} at={[62, 4]} /></div></S>

      <S id="couple-wedding" w={520}><Couple outfit="festive" /></S>
      <S id="couple-casual" w={520}><Couple outfit="casual" /></S>
      <S id="couple-cricket" w={520}><div className="flex items-end"><Char who="h" outfit="cricket" pose="love" className="w-1/2 -mr-[9%]" /><Char who="s" outfit="cricket" pose="love" flip className="w-1/2 -ml-[9%]" /></div></S>
      <S id="puppy" w={220}><Puppy /></S>
    </div>
  )
}
