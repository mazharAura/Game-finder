import { HStack, Image, List, ListItem, Text } from '@chakra-ui/react';
import useGenres, { Genre } from '../hooks/useGenres';

export const GenreList = () => {
    const {data}= useGenres();
  return (
    <>
    <List>
        {data.map((genre)=>(
            <ListItem key={genre.id} paddingY='5px'>
                <HStack>
                    <Image boxSize='32px' borderRadius={8} src={genre.image_background} objectFit='cover'/>
                    <Text fontSize='lg' whiteSpace='nowrap' textOverflow='ellipsis' overflow='hidden'>
                        {genre.name}
                    </Text>
                </HStack>
            </ListItem>
        ))}
    </List>
    </>
  )
}

export default GenreList;
