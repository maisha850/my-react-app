
import { useState } from 'react';
import './Country.css'

const Country = ({country,  handlevisiedCountries,handleFlags}) => {
    const [visit, setVisit]=useState(false)
   
    const handleBtn=()=>{
setVisit(visit? false : true)
  handlevisiedCountries(country)
    }
    return (
        <div className={`country ${visit && ' countryVisit'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common} </h3>
            <p>Population: {country.population.population}</p>
            <p>Capital: {country.capital.capital} </p>
            <p>Region: {country.region.region} </p>
            <p>Area: {country.area.area} | {country.area.area>300000 ? 'Large Counrty': 'Small Country'}</p>
            <button onClick={handleBtn} className='btnStyle'>{visit ? 'Visited' : 'Not Visited'}</button>
            <button onClick={()=>handleFlags(country.flags.flags.png)} className='btnStyle'style={{marginLeft:'150px'}}>Add to flag</button>
        </div> 
    );
};

export default Country;