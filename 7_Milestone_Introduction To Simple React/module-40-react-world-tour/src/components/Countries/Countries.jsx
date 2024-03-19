import { useEffect } from "react";
import { useState } from "react";
import Country from "../Country/Country";
import './Countries.css'

const Countries = () => {
    const [countries, setCountries] = useState([]);
    const [visitedCountries, setVisitedCountries] = useState([]);
    const[visitedFlags, seTVisitedFlags] = useState([]);


    useEffect(() => {
        fetch('https://restcountries.com/v3.1/all')
            .then(res => res.json())
            .then(data => setCountries(data))
    }, [])

    const handleVisitedCountry = country =>{
        console.log('add this to your visited Country')
        console.log(country)
        const newVisitedCountries = [...visitedCountries, country]
        setVisitedCountries(newVisitedCountries)
    }

    const handleVisitedFlags = flag => {
        const newVisitedFlags= [...visitedFlags, flag];
        seTVisitedFlags(newVisitedFlags);
    }

    //remove ite, from an array in a state
    //Use filter to select all the elements except the one you want to remove

    return (
        <div>
            <h3>Countries : {countries.length}</h3>
            {/* Visited Country */}
            <div>
                <h5>Visited Countries: {visitedCountries.length}</h5>
                <ul>
                    {
                        visitedCountries.map(country => <li key={country.cca3}>{country.name.common}</li>)
                    }
                </ul>
            </div>
            <div className="flag-container">
                    {
                        visitedFlags.map((flag, idx)=> <img className="flag-container" key={idx} src={flag}></img>)
                    }
            </div>
            {/* Display Countries */}
            <div className="country-container">
                {
                    countries.map(countrieInfo => <Country key={countrieInfo.cca3}
                        handleVisitedCountry={handleVisitedCountry}
                        handleVisitedFlags={handleVisitedFlags} country={countrieInfo}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;