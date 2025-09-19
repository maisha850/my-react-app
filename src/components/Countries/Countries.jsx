import React, { use, useState } from 'react';
import Country from './Country';
import './Countries.css'

const Countries = ({countriesPromise}) => {
    const allcountries=use(countriesPromise)
    const countries=allcountries.countries
    const [visitedCountries, setVisitedCountries]=useState([])
    const [visitedFlags, setVisitedFlags]=useState([])
    console.log(visitedFlags)

const handleFlags=(flags)=>{
    const addFlgs=[...visitedFlags,flags]
    setVisitedFlags(addFlgs)
}
   
    const handlevisiedCountries=(country)=>{
const newVisitedCountries=[...visitedCountries, country]
setVisitedCountries(newVisitedCountries)

    }
    return (
        <div>
            <h1>Explore the Countries: {countries.length}</h1>
            <h2>Total Countries Visited: {visitedCountries.length}</h2>
            
            <ol>
                {
                    
                    visitedCountries.map(countries=> <li>{countries.name.common}</li>)
                }
                </ol>
                <h2>Total Flags:{visitedFlags.length}</h2>
                {
                    visitedFlags.map(flags=><img src={flags} className='flag'></img>)
                }
               
              
            

         <div className='countries'>
             {
            countries.map(country=><Country 
                key={country.cca3.cca3}
                country= {country}
                handlevisiedCountries={handlevisiedCountries}
                handleFlags={handleFlags}
             
                >
                    
                </Country>)
          }
         </div>
        </div>
    );
};

export default Countries;