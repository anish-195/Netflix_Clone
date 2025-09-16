import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom'



const TitleCards = ({title, category}) => {

  const [apidata, setApiData] = useState([])
  const cardsRef = useRef();

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiNmFlNWMxZmZkYWEwODJkZThlNjZhOTYzMmYxZTY1NCIsIm5iZiI6MTc1ODAwNzkzNy4wMTYsInN1YiI6IjY4YzkxMjgxMmJmZmZiZDc3Mzc4YmU1MSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.2D76oGj23GSew_Ci28LrHp5ZACy_VmIVO0C1oHbj750'
  }
};



const handleWheel =(e)=>{
  e.preventDefault();
  cardsRef.current.scrollLeft += e.deltaY;
}

useEffect(()=>{
  fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));
  cardsRef.current.addEventListener('wheel',handleWheel)
},[])

  return (
    <div className='title-cards'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className='card-list' ref={cardsRef}>
        {apidata.map((cards,index)=>{
            return <Link to={`/player/${cards.id}`} className="card" key={index}>
              <img src={'https://image.tmdb.org/t/p/w500'+cards.backdrop_path} alt="" />
              <p>{cards.original_title}</p>
            </Link>
        })}
      </div>
    </div>
  )
}

export default TitleCards
