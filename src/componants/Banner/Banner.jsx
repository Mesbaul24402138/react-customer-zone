import React from 'react';
import vector1 from '../../assets/vector1.png'

const Banner = ({addtocart,resol}) => {

    
    
    return (
        <div className="flex flex-col gap-5 md:flex-row   w-11/12 md:justify-between md:px-11 mx-auto">
            
            
            <div style={{ backgroundImage: `url(${vector1}),linear-gradient(to right, #632EE3, #9F62F2)`}} className=' text-white   w-full text-center  place-content-center md:w-4/8 h-[200px] rounded-xl mr-5  '>
                 <span className='text-xl'>In Progress</span>
                  <br></br>
                 <span className='font-bold text-4xl'>{addtocart.length}</span>
            </div>



            <div style={{ backgroundImage: `url(${vector1}),linear-gradient(to right, #54CF68, #00827A)`}}  className=' text-white w-full md:w-4/8 h-[200px] rounded-xl  place-content-center text-center   '>
               <span className='text-xl'>Resolve</span> 
                <br></br>
               <span className='font-bold text-4xl'>{resol.length}</span>
            </div>
        </div>
    );
};
"h-14 bg-linear-to-r from-cyan-500 to-blue-500"
export default Banner;