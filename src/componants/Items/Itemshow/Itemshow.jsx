import React from 'react';
import { toast } from 'react-toastify';
const Itemshow = ({item,handleData}) => {

   
    let aleart=(id)=>{
        toast(`#${id}th ticket in-progress`)
    }
   
  
    
    return (
        <div onClick={()=>{
            
            handleData(item)
            aleart(item.id)
        
        }}
        
        
        className='shadow-xl  p-5'>
           <div className='flex justify-between items-center-safe'>
                <h1 className='text-sm md:text-lg font-bold'>{item.title}</h1>
                <button   className={` rounded-4xl btn ${item.status=="In-Progress"?'bg-yellow-200':'bg-green-200'}`} >
                    <div className={`h-3  w-3 rounded-full ${item.status=="In-Progress"?'bg-yellow-600':'bg-green-500'}`}></div>{item.status}</button>
           </div>


           <p className='text-gray-500'>{item.description}</p>

           <div className='flex justify-between'>
                <div className='flex gap-3 items-center-safe text-xs'>
                    <p >{item.id}</p>
                    <h6 className={
                        item.priority==="HIGH PRIORITY"?'text-red-600':item.priority==="MEDIUM PRIORITY"?'text-green-400':'text-yellow-400'
                    }>{item.priority}</h6>
                </div>
                <div className='flex gap-3 items-center-safe'>
                    <p>{item.assignee}</p>
                    <p>{item.date}</p>
                </div>
           </div>
        </div>
    );
};

export default Itemshow;


