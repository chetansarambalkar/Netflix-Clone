import React from 'react'
import'./Home.css'
import Navbar from "../../components/Navbar/Navbar.jsx"
import hero_banner from "../../assets/hero_banner.jpg"
import hero_title from "../../assets/hero_title.png"
import play_icon from "../../assets/play_icon.png"
import info_icon from "../../assets/info_icon.png"
import TitleCards from '../../components/TitleCards/TitleCards.jsx'
import Footer from '../../components/Footer/Footer.jsx'
const Home = () => {
  return (
    <div className='home'>
    <Navbar></Navbar>
    <div className="hero">
      <img src={hero_banner} alt="" className='banner-img'></img>
      <div className="hero-caption">
        <img src={hero_title} alt="" className='caption-img'></img>
        <p>Discovering his ties to a secret ancient order, a young 
          man living in modern Istanbul embarks on a quest to save the
          city from an importan enemy.</p>
          <div className="hero-btns">
            <button className='btn' onClick={()=>window.open("https://www.youtube.com/watch?v=-hyEvH0JPpo","_blank")}><img src={play_icon} alt=""></img>Play</button>
            <button className='btn dark-btn' onClick={()=>window.open("https://www.themoviedb.org/movie/585839-the-protector","_blank")}><img src={info_icon} alt=""></img>More Info</button>
          </div>
          <TitleCards></TitleCards>
      </div>
    </div>
    <div className="more-cards">
      <TitleCards title={"Blockbuster Movies"} category={"top_rated"}></TitleCards>
      <TitleCards title={"Only on Netflix"} category={"popular"}></TitleCards>
      <TitleCards title={"Upcomming Movies"} category={"upcoming"}> </TitleCards>
      <TitleCards title={"Top Picks For You"} category={"now_playing"} >  </TitleCards>
    </div>
    <Footer></Footer>
    </div>
  )
}

export default Home




