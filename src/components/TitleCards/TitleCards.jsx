import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import cards_data from "../../assets/cards/Cards_data"
import { Link } from 'react-router-dom'
const TitleCards = ({title,category}) => {
  const [apiData,setApiData]=useState([])
  const cardsRef=useRef()
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyYzRlMmNhZjFkNmI2NTI2Y2JlMzU3NmZiZDAyMzBjZSIsIm5iZiI6MTc2NTg3NDE5Mi40LCJzdWIiOiI2OTQxMWExMDY1MGY1MDg2M2FjMDE5NzAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.MJIEWJH2e7GiWn9U54RYB5VIn1-1gYn8maf8kYus-0Y'
  }
};

const handleWheel=(e)=>{
 event.preventDefault;
 cardsRef.current.scrollLeft+=event.deltaY;
}
useEffect(()=>{
  fetch(
`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`,
options
)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));
  cardsRef.current.addEventListener('wheel',handleWheel)
},[]) 
console.log(apiData);
  return (
    <div className='title-cards'>
        <h2>{title?title:"Popular on Netflix"}</h2>
        <div className="card-list" ref={cardsRef}>
        {
          apiData.map((card,index)=>{
            return <Link to={`/player/${card.id}`} className="card" key={index}>
              <img src={"https://image.tmdb.org/t/p/w500"+card.backdrop_path} alt=""></img>
              <p>{card.original_title}</p>
            </Link>
          })
        } 
        </div>
    </div>
  )
}

export default TitleCards
