import React, { useState } from 'react';

const RoverPhotos = () => {
  const [photos, setPhotos] = useState([]);

  const fetchPhotos = async () => {
    try {
      const res = await fetch(
        'https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos?sol=1000&api_key=eZrQDCNL8A4yyhKwAOe7hnByjd1BTLRglykkvwiC'
      );
      const data = await res.json();
      setPhotos(data.photos.slice(0, 10));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Mars Rover Photos</h2>
      <button onClick={fetchPhotos} className="btn">Fetch Photos</button>
      <div className="row">
        {photos.map((photo, i) => (
          <div className="col s12 m4" key={i}>
            <div className="card">
              <div className="card-image">
                <img src={photo.img_src} alt="Mars Rover" />
              </div>
              <div className="card-content">
                <p>{photo.camera.full_name}</p>
                <p>{photo.earth_date}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoverPhotos;
