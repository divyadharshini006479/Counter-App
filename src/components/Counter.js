import  { useState } from 'react';
import myImage from '../images/images.jpg'

function Counter() {
    // Syntax for State
    const[count,setCount]=useState(0);

    // Increment Function
    // const increment=()=>{
    //      if(count<7){
    //      setCount(count+1);
    //  }
    //  };
    //  const decrement=()=>{
    //      if(count>0){
    //      setCount(count-1);
    //  }
    //  };
  return (
    <div style={{
        margin:'10px 10px 10px 250px',
        padding:'10px 10px 10px 10px',
        width:'1px',
        height:'20px'
    }}>


        <div>
            <img src={myImage} alt='Watch'/>
        </div>
      {/* <h1>Count:{count}</h1> */}
      
        {/* <input type='number' value={count}/> */}
        <div style={{
            display:'flex'
        }}>
      <button type='button' onClick={()=>setCount(count+1)}>Increment</button>
      <input type='number' value={count}/>
      <button type='button' onClick={()=>setCount(count-1)}>Decrement</button>
      </div>
<br></br>
<br></br>
      <div>
      <button type='button' className='btn btn-primary'>Buy Now</button>
      </div>
      
    </div>
  );
}

export default Counter
