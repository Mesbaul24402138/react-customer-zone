import React from 'react';
import { toast } from 'react-toastify';

const Addtocart = ({data,removefunction,getdatafromAddtocart}) => {
  
    let aleart=(id)=>{
            toast(`Resolved #${id}th Ticket` )
    }
    
    return (
        
            <div className='shadow-lg p-6'>
                <h1 className='text-xl mb-3'>{data.title}</h1>
                <button onClick={()=>{
                   
                    getdatafromAddtocart(data)
                    removefunction(data)
                    aleart(data.id)
                }
                } className='bg-green-500 rounded-xl w-full py-2 text-xl text-white'>Complete</button>

            </div>

         
        
        
    );
};

export default Addtocart;


