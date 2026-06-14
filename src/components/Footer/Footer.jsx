import React from 'react'
import './Footer.css'
import youtube_icon from "../../assets/youtube_icon.png"
import twitter_icon from "../../assets/twitter_icon.png"
import instagram_icon from "../../assets/instagram_icon.png"
import facebook_icon from "../../assets/facebook_icon.png"
const Footer = () => {
  return (
    <div className='footer'>
     <div className="footer-icons">
       <img src={youtube_icon} onClick={()=>window.open("https://www.youtube.com/","_Blank")} alt=""></img>
       <img src={twitter_icon} onClick={()=>window.open("https://x.com/","_Blank")} alt=""></img>
       <img src={instagram_icon} onClick={()=>window.open("https://x.com/","_Blank")} alt=""></img>
       <img src={facebook_icon} onClick={()=>window.open("https://www.facebook.com","_Blank")} alt=""></img>
     </div>
     <ul>
      <li>Audio Description</li>
      <li>Help Center</li>
      <li>Gift Cards</li>
      <li>Media Center</li>
      <li>Investor relations</li>
      <li>Jobs</li>
      <li>Terms of use</li>
      <li>Privacy</li>
      <li>Legal Notices</li>
      <li>Cookie Preference</li>
      <li>Corporate Information</li>
      <li>Contact Us</li>
     </ul>
     <p className='copyright-text'>@ 1997-2026 Netflix, Inc.</p>
    </div>
  )
}

export default Footer