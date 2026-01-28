import './App.css'
import SlotMachine from './components/SlotMachine';
import ProfileCard, { type ProfileCardProps } from './components/ProfileCard';

const personData: ProfileCardProps[] = [
  {name: 'John Doe', img: 'https://via.placeholder.com/150', skills: 'React, JavaScript, CSS', city: 'New York', born: 1990},
  {name: 'Jane Doe', img: 'https://via.placeholder.com/150', skills: 'React, JavaScript, TypeScript', city: 'Stockholm', born: 1991},
  {name: 'John Smith', img: 'https://via.placeholder.com/150', skills: 'React, JavaScript, Python', city: 'Helsinki', born: 1992},
]

const personDataEmpty: ProfileCardProps[] = []


function App() {

  return (
    <>
    <h1>React grunder</h1>

    {/* <h2>Slot Machine</h2>
      <SlotMachine s1="🍌" s2="🍌" s3="🍌" />
      <SlotMachine s1="🍒" s2="🍇" s3="🍌" />
      <SlotMachine s1="🍒" s2="🍌" s3="🍎" /> */}

    <h2>Persons</h2>
    <ul>
    {/* {
      personData.map((person: ProfileCardProps) => (
        <li>
            <ProfileCard 
              key={person.name} 
              name={person.name} 
              img={person.img} 
              skills={person.skills} 
              city={person.city} 
              born={person.born}
              />
        </li>
      ))
    } */}
    {/* Konditionell rendering med short circuit && */}
     {/* { personDataEmpty.length > 0 && personData.map((person: ProfileCardProps) => (
        <li>
            <ProfileCard 
              key={person.name} 
              name={person.name} 
              img={person.img} 
              skills={person.skills} 
              city={person.city} 
              born={person.born}
              />
        </li>
      ))
    }  */}
    {/* Konditionell rendering med ternary operator */}
      { personDataEmpty.length > 0 ? personData.map((person: ProfileCardProps) => (
        <li>
            <ProfileCard 
              key={person.name} 
              name={person.name} 
              img={person.img} 
              skills={person.skills} 
              city={person.city} 
              born={person.born}
              />
        </li>
      )) : "No persons data"
    } 
    </ul>

    </>

  )
}



export default App
