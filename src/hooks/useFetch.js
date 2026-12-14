
import { useState ,useEffect} from "react"

const useFetch =(url)=>{
const [data,setData] = useState(null)
const [loading,setLoading] = useState(true)
const [error,setError] = useState(null)

useEffect(()=>{
   
   async function display() {
    try{
      setLoading(true)

       const response = await fetch(url);
       const result = await response.json();
       setData(result);
       setLoading (false);
    }
    catch(error){
         console.error("An error occurred:", error);
         setError(error) 
         setLoading(false)
        }
      }
   display();
      
},[url])

return  {data, loading ,error}
  
}

export default useFetch;