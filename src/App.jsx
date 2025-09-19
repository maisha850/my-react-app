import React from 'react';
import Countries from './components/Countries/Countries';
const countriesPromise=fetch('https://openapi.programming-hero.com/api/all')
.then(res=>res.json())
const App = () => {
  return (
    <div>
      <Countries countriesPromise={countriesPromise}></Countries>
    </div>
  );
};

export default App;