import { Button, HStack, Image, List, ListItem, Text } from '@chakra-ui/react';
import useGenres, { Genre } from '../hooks/useGenres';
import GenresListSkleton from './GenresListSkleton';

interface Props{
    onSelecteGenre: (genre:Genre) => void;
    slectedGenre: Genre | null
}

export const GenreList = ({onSelecteGenre, slectedGenre}: Props) => {
    const {data, error,isLoading}= useGenres();
    const Skeletons = [1,2,3,4,5,6,7,8,9,10,11,12]; 
    if(isLoading) return Skeletons.map((s)=> <GenresListSkleton key={s}/>);
    if(error) return null;
  return (
    <>
    <List>
        {data.map((genre)=>(
            <ListItem key={genre.id} paddingY='5px'>
                <HStack>
                    <Image boxSize='32px' borderRadius={8} src={genre.image_background} objectFit='cover'/>
                    <Button fontSize='lg' fontWeight={genre.id === slectedGenre?.id? 'bold':'normal'} onClick={() => onSelecteGenre(genre)} variant='link'>{genre.name}</Button>
                </HStack>
            </ListItem>
        ))}
    </List>
    </>
  )
}

export default GenreList;
