import { HStack, Image } from '@chakra-ui/react'
import logo from '../assets/logo.webp';
import { ColorModeSwitch } from './ColorModeSwitch';
import SearchInput from './SearchInput';
interface Prop{
    onSearch:(searchText: string) => void;
}
export const NavBar = ({onSearch}: Prop) => {
  return (
    <>
    <HStack  padding="10px">
        <Image borderRadius={10} src={logo} boxSize="50px"/>
        <SearchInput onSearch={onSearch} />
        <ColorModeSwitch/>
    </HStack>
    </>
  )
}
