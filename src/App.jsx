import React from 'react';
import MarsWeather from './MarsWeather';
import RoverPhotos from './RoverPhotos';
import APOD from './APOD';
import 'materialize-css/dist/css/materialize.min.css';

function App() {
  return (
    <div className="App container">
      <h1 className="center-align">Mars Explorer Hub</h1>
      <MarsWeather />
      <RoverPhotos />
      <APOD />
    </div>
  );
}

export default App;
