import React, { useEffect, useState } from 'react'
import apiClient from '../services/api-client';
import { SimpleGrid, Text } from '@chakra-ui/react';
import useGames from '../hooks/useGames';
import { GameCard } from './GameCard';
import { GameCardSkleton } from './GameCardSkleton';
import GameCardContainer from './GameCardContainer';

export const GameGrid = () => {
   const {data,error, isLoading}=useGames();
   const Skeletons = [1,2,3,4,5,6,7,8]; 
  return (
    <>
    {error && <Text>{error}</Text>}
    <SimpleGrid columns={{sm:1, md:2, lg:3, xl:4}} spacing={3} padding={10}>
    {isLoading && Skeletons.map((s)=> (
      <GameCardContainer> 
        <GameCardSkleton />
      </GameCardContainer>
    )
    )}
        {data.map((game) => (
          <GameCardContainer> 
            <GameCard key={game.id} game={game}/>
           </GameCardContainer>  
        ))}
    </SimpleGrid>
    </>
  )
}
