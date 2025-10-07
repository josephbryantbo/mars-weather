import React, { useState } from 'react';

const APOD = () => {
  const [apods, setApods] = useState([]);

  const fetchAPOD = async () => {
    try {
      const res = await fetch(
        'https://api.nasa.gov/planetary/apod?api_key=eZrQDCNL8A4yyhKwAOe7hnByjd1BTLRglykkvwiC&count=5'
      );
      const data = await res.json();
      setApods(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Astronomy Picture of the Day</h2>
      <button onClick={fetchAPOD} className="btn">Fetch APODs</button>
      <div className="row">
        {apods.map((apod, i) => (
          <div className="col s12 m6" key={i}>
            <div className="card">
              {apod.media_type === 'video' ? (
                <iframe src={apod.url} width="100%" title={apod.title} />
              ) : (
                <img src={apod.url} alt={apod.title} />
              )}
              <div className="card-content">
                <h5>{apod.title}</h5>
                <p>{apod.date}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default APOD;
