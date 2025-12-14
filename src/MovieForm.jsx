import React, { useState } from 'react';

function MovieForm() {
 
  const [movie, setMovie] = useState({
    title: '',
    genre: ''
  });


  const handleChange = (e) => {
    const { name, value } = e.target;
    setMovie({ ...movie, [name]: value });
  };


  const handleSubmit = (e) => {
    e.preventDefault(); 
    console.log('Dodano film:', movie); 
  };

  return (
    <div className="movueTypes">
      <h2>Dodaj Film</h2>
      <form onSubmit={handleSubmit}>
      
        <div className="TypyFilmow">
          <label >Tytuł filmu</label>
          <select
            className="movieTitleList"
            id="movieTitle"
            name="title"
            value={movie.title}
            onChange={handleChange}
          >
            <option value="">Wybierz tytuł filmu</option>
            <option value="Kevin sam w domu">Kevin sam w domu</option>
            <option value="Na skraju jutra">Na skraju jutra</option>
            <option value="Halloween">Halloween</option>
          </select>
        </div>

       
        <div className="movieGenreList">
          <label htmlFor="movieGenre">Rodzaj</label>
          <select
            className="movieGenreList"
            id="movieGenre"
            name="genre"
            value={movie.genre}
            onChange={handleChange}
          >
            <option value="">Wybierz gatunek</option>
            <option value="Komedia">Komedia</option>
            <option value="Sensacja">Sensacja</option>
            <option value="Horror">Horror</option>
          </select>
        </div>

        
        <button type="submit" className="btn">
          Dodaj
        </button>
      </form>
    </div>
  );
}

export default MovieForm;