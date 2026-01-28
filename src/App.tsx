import './App.css'
import SlotMachine from './components/SlotMachine';
import ProfileCard, {type ProfileCardProps} from './components/ProfileCard';

const personData: ProfileCardProps[] = [
  {name: 'John Doe', img: 'https://via.placeholder.com/150', skills: 'React, JavaScript, CSS', city: 'New York', born: 1990},
  {name: 'Jane Doe', img: 'https://via.placeholder.com/150', skills: 'React, JavaScript, TypeScript', city: 'Stockholm', born: 1991},
  {name: 'John Smith', img: 'https://via.placeholder.com/150', skills: 'React, JavaScript, Python', city: 'Helsinki', born: 1992},
]


function App() {

  return (
    <>
    <h2>Slot Machine</h2>
      <SlotMachine s1="🍌" s2="🍌" s3="🍌" />
      <SlotMachine s1="🍒" s2="🍇" s3="🍌" />
      <SlotMachine s1="🍒" s2="🍌" s3="🍎" />
  

    <h2>Persons</h2>

     </>


  )
}



export default App
