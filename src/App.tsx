import { Button, ButtonGroup, Grid, GridItem, HStack, Show } from "@chakra-ui/react"
import { NavBar } from "./components/NavBar"
import { GameGrid } from "./components/GameGrid"
import GenreList from "./components/GenreList"
import { useState } from "react"
import { Genre } from "./hooks/useGenres"
import { PlatformSelector } from "./components/PlatformSelector"
import { Platform } from "./hooks/useGames"
import SortSelector from "./components/SortSelector"

function App() {
  const [selectedGenre, setSelectedGennre] = useState<Genre | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(null);
  return (
   <Grid 
   templateAreas={{
    base: `"nav" "main"`,
    lg:`"nav nav" "aside main"`,
   }}
   templateColumns={{
    base: '1fr',
    lg: '200px 1fr'
   }}>
    <GridItem area="nav" ><NavBar/></GridItem>
    <Show above="lg">
    <GridItem area="aside" paddingX={5}>
      <GenreList slectedGenre={selectedGenre} onSelecteGenre = {(genre)=> setSelectedGennre(genre)}/>
    </GridItem>
    </Show>
    <GridItem area="main">
      <HStack spacing={5} paddingLeft={10}>
        <PlatformSelector selectedPlatform={selectedPlatform} onSelectPlatform = {(platform)=> setSelectedPlatform(platform)}/>
        <SortSelector/>
      </HStack>
      <GameGrid  selectedGenre={selectedGenre} selectedPlatform={selectedPlatform}/>
      </GridItem>
   </Grid>
  )
}

export default App
