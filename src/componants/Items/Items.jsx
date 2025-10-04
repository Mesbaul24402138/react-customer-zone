import React, { use, useState } from 'react';
import Itemshow from './Itemshow/Itemshow';

import Ticket from './Ticket';
import Resolve from './Itemshow/Resolve';


const Items = ({fetchData,handleData,addtocart,removefunction,resolvelength}) => {
    let data=use(fetchData)
    console.log(data);
    
    
    let [items,setItems]=useState(data)

    let [resolve,setresolve]=useState([])
    
    
  

 
    let getdatafromAddtocart=(getdata)=>{
       setresolve([...resolve,getdata])
       
   setItems(items.filter(item => item.id !== getdata.id))

    }

    
    resolvelength(resolve)
    return (
        <div className='md:flex max-w-[1250px]  mx-auto'>
            
            
            <div className=' md:w-8/12'>
                <h1 className=' text-2xl mb-5 mt-12 font-bold'>Customer Tickets:</h1>
                <div className='md:grid  p-2 md:grid-cols-2  gap-4'>
                          {
                    items.map(item=><Itemshow key={item.id}  addtocart={addtocart} handleData={handleData} item={item}></Itemshow>)
                }
                </div>
            </div> 



            <div className='md:w-4/12 my-10 '> 
                <h1 className='text-2xl mb-3 font-bold'>Ticket Status</h1>
                
                <Ticket getdatafromAddtocart={getdatafromAddtocart} addtocart={addtocart} removefunction={removefunction}></Ticket>
               
               <h1 className='text-2xl pt-6 pb-3 font-semibold'>Resolve Task</h1>
                
                
                <Resolve resolve={resolve}></Resolve>
             
               
                

                
                
            </div>
        </div>
    );
};

export default Items;




