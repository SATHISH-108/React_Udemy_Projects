import React, {useState, useEffect} from 'react'

// const clientID = `?client_id=${process.env.REACT_APP_ACCESS_KEY}`;
const mainUrl = `https://api.unsplash.com/photos/`;
const searchUrl = `https://api.unsplash.com/search/photos/`;

export default function StockPhotos() {
    const [loading, setLoading]=useState(false);
    const [photos, setPhotos]=useState([]);
    const fetchImages=async()=>{
        let url=`${mainUrl}?
        client_id=CMgItRinh4BLqZYENqG0no82bgUfBFE-daOHIrwzCOI`
        try{
            const response=await fetch(url)
            const data= await response.json()
            console.log(data);
        }
        catch(error){
            setLoading(false)
            console.log(error)
        }
    }
    useEffect(()=>{
        fetchImages()
    },[])
  return (
    <div>
        Photo Component
    </div>
  )
}
