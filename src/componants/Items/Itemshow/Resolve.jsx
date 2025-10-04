import React from 'react';

const Resolve = ({resolve}) => {

    
   
    
    return (
        <div >

           
                
                
                <div className='min-h-[200px]  bg-gray-200'>


                    {
                        resolve.length==0?<h1 className="text-xl text-center pt-20">Nothing  found</h1>: resolve.map(eachdata=><div className='bg-sky-300 p-4 mb-6 rounded-lg'>
                            <h1>{eachdata.title}</h1>
                            <p className='text-green-400'>completed</p>

                        </div>
                        )
                        }
                    
                </div>
        </div>

           
       
    );
};

export default Resolve;