import { useEffect, useState } from "react"

const Card = ({title}) => {

  const [count, setCount] = useState(0);  
  const [hasLiked, setHasLiked] = useState(false);

  useEffect( () => {
    console.log(`${title} has been liked: ${hasLiked}`);
  }, [hasLiked]);

  useEffect(() => {
    console.log('CARD RENDERED')
  }, []);

  return(
    <div className='card' onClick={() => setCount(count +1)}>
          {/* <div className='card' onClick={() => setCount((prevState) => {prevState + 1})}> */}

      <h2>{title} <br/> {count || null}</h2>

      <button onClick={() => setHasLiked(!hasLiked)} >
        {hasLiked ? '❤\uFE0F' : '🤍'}
      </button>
    </div>
  )
}
const App = () => {
  return (
    <div className="card-container">
      <h2>Functional Comp</h2>

      <Card title ="Star Wars" rating={5} isCool={true} actors={[{name: 'Actors'}]}/>
      <Card title ="Avatar"/>
      <Card title = "The Lion King"/>

    </div>
  ) 
}


export default App
