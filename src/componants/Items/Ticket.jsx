import Addtocart from './Itemshow/Addtocart'

const Ticket = ({removefunction,addtocart,getdatafromAddtocart}) => {




    return (
        <div>
                   <div className=' min-h-[300px] bg-gray-200'>

                        {
                            addtocart.length==0?<h1 className="text-xl text-center pt-30">Nothing found</h1>:
                             addtocart.map(data=><Addtocart  getdatafromAddtocart={getdatafromAddtocart} removefunction={removefunction} key={data.id} data={data}></Addtocart>)
                        }
                       

                      
                </div>
             
        </div>
    );
};

export default Ticket;