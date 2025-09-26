import bullsEye from '../assets/bullsEye.jpg'
import thumbsUp from '../assets/thumbsUp.jpg'
import meh from '../assets/meh.jpg';
import { Image, ImageProps } from '@chakra-ui/react';
interface Props{
    rating: number
}
export const Emoji = ({rating}:Props) => {
    if(rating < 3) return null;

    const emojiMap:{ [key: number]: ImageProps} = {
        3: {src: meh , alt:'meh', boxSize: '25px'},
        4: {src: thumbsUp , alt:'Thumbs Up', boxSize:'25px'},
        5: {src: bullsEye , alt:'Bulls Eye',boxSize:'25px'},
    }
  return (
    <Image {...emojiMap[rating]} marginTop={1} />
  )
}
export default Emoji
