import React,{useState} from 'react'
import {studentdata} from './studentdata'
export default function App() {
  const [search,setSearch]=useState("")
  const filteredStudents=studentdata.filter((i)=>i.name.toLowerCase().includes(search.toLowerCase()) || i.location.toLowerCase().includes(search.toLowerCase())
)
  return (
    <div className='container'>
      <div className='row'>
      <h2>Students Profile</h2>
      <input type="text" placeholder='Enter name or location'value={search} onChange={(e)=>setSearch(e.target.value)}/>
      </div>
      <div className='row row-cols-1 row-cols-md-3'>
      {
        filteredStudents.length==0?(
          <div>No data matches</div>
        ):(
          <>
            {
              filteredStudents.map((std)=>(
                <div className='col'>
                <div key={std.id} className='card p-3'>
                <p>Name:{std.name}</p>
                <p>Age:{std.age}</p>
                <p>Email:{std.email}</p>
                <p>Location:{std.location}</p>
                <p>Btach:{std.batch}</p>
                <p>Phone:{std.phone}</p>
                </div>
                </div>
              ))
            }
            </>
           
        )
      }
    </div>
    </div>
  )
}

