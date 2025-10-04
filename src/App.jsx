import { Suspense, useState } from "react"
import Banner from "./componants/Banner/Banner"
import Items from "./componants/Items/items"
import Navber from "./componants/Navber/Navber"
import Footer from "./componants/Footer/Footer"
import { ToastContainer,  } from 'react-toastify';

let fetchData=fetch('./assaignment.json')
.then(res=>res.json())


function App() {

  let [addtocart,setaddtocart]=useState([])

  let [resol,setresol]=useState(0)

  let resolvelength=(resolveData)=>{
 setresol(resolveData)

  
  }
  

  let removefunction=(idea)=>{

  let update=addtocart.filter(items=>items.id !==idea.id)
  setaddtocart(update)

  }
  

  
  let handleData = (item) => {
  let exists = addtocart.find(data => data.id === item.id);
  if (!exists) {
    setaddtocart([...addtocart, item]);
  }
}





//   }




  return (
    <>
        <Navber></Navber>
       
          <Banner resol={resol} addtocart={addtocart}></Banner>
          <Suspense fallback={<p>Loading</p>}>
                   <Items addtocart={addtocart} resolvelength={resolvelength}  removefunction={removefunction} handleData={handleData} fetchData={fetchData}></Items>
          </Suspense>
          
         <Footer></Footer>


         <ToastContainer />
       
        
    </>
  )
}

export default App
