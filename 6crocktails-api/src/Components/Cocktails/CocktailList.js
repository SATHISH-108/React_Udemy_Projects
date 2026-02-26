import React from "react";
// import { appContext } from './Context';
import { useGlobalContext } from "./ContextEx";
import { Link } from "react-router-dom";
import Loading from "./Loading";
export default function CocktailList() {
  const { loading, setLoading, cocktails } = useGlobalContext();
  // console.log(cocktails);
  //  console.log(cocktails.length);
  if (loading) {
    return <Loading />;
  }
  if (cocktails.length < 1) {
    return <p>No cocktails matched your search criteria</p>;
  }

  return (
    <div>
      <h4>CocktailList</h4>
      {/* <appContext.Consumer>
    {(value)=>console.log(value)}
  </appContext.Consumer> */}

      {cocktails.map((item) => {
        const {
          idDrink,
          strDrink,
          strDrinkThumb,
          strAlcoholic,
          strGlass,
        } = item;
        return (
          <div key={idDrink} className="cock-list-container">
            <div key={idDrink} className="un-list">
              <img
                src={strDrinkThumb}
                alt={strDrinkThumb}
                className="cocktail-image"
              />
              <p>{strDrink}</p>
              <p>{strAlcoholic}</p>
              <p>{strGlass}</p>
              <Link to={`cocktail/:${idDrink}`}>
                <button>Details</button>
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
