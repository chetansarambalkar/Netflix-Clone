import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from "../../assets/back_arrow_icon.png"
import { useNavigate, useParams } from 'react-router-dom'
const Player = () => {
  const {id}=useParams();
  const navigate=useNavigate();
  const [apiData, setApiData] = useState(null);

  const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyYzRlMmNhZjFkNmI2NTI2Y2JlMzU3NmZiZDAyMzBjZSIsIm5iZiI6MTc2NTg3NDE5Mi40LCJzdWIiOiI2OTQxMWExMDY1MGY1MDg2M2FjMDE5NzAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.MJIEWJH2e7GiWn9U54RYB5VIn1-1gYn8maf8kYus-0Y"
  }
};
useEffect(() => {
 fetch(`https://api.themoviedb.org/3/movie/${id}/videos`, options)
    .then(res => res.json())
    .then(data => {
      if (data.results?.length > 0) {
        setApiData(data.results[1]);
      }
    })
    .catch(err => console.error(err));
}, []);
  return (
    <div className='player'>
      <img src={back_arrow_icon} alt=" " onClick={()=>{
        navigate(-2)
      }}></img>
      <iframe height="90%" width="90%" src={`https://www.youtube.com/embed/${apiData?.key}`}
      title="Trailer" frameBorder='0' allowFullScreen></iframe>
      <div className="player-info">
        <p>{apiData?.published_at.slice(0,10)}</p>
        <p>{apiData?.name}</p>
        <p>{apiData?.type}</p>
      </div>
    </div>
  )
}

export default Player






