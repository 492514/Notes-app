import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'

const App = () => {

  const [value, setvalue] = useState([])
  const [isEditing, setIsEditing] = useState(null);
  const [titleval, settitleval] = useState('')
   const [isDescriptionEditing, setIsDescriptionEditing] = useState(null);
  const [discriptionval, setdiscriptionval] = useState('')
  function fetchAllData(){
    axios.get("https://notes-app-s97q.onrender.com/api/notes")
  .then((res)=>{
    setvalue(res.data.note)
   
  })
  }

  function deleteHandle(noteid){
   axios.delete("https://notes-app-s97q.onrender.com/api/notes/"+noteid)
   .then(()=>{
     fetchAllData()
   })
  }

  function createNote(e){
   e.preventDefault()
  const {title,discription} = e.target.elements;
  axios.post('https://notes-app-s97q.onrender.com/api/notes',{title:title.value,discription:discription.value})
  .then(() =>{
   fetchAllData()
  })

 
  }

  function updateTitleNote(noteid){
   console.log(titleval,discriptionval)
   axios.patch(`https://notes-app-s97q.onrender.com/api/notes/${noteid}`,{title:titleval,discription:discriptionval})
   .then(()=>{
    fetchAllData()
    setIsEditing(null)
    setIsDescriptionEditing(null)
   })
  }

  function handleTrueFalse(note){
   setIsEditing(note._id)
   setIsDescriptionEditing(note._id)
   settitleval(note.title)
   setdiscriptionval(note.discription)
  }

  useEffect(()=>{
    fetchAllData()
  },[])



  return (
    <div className='maindiv'>
  
      <div className='formBox'>
        <form onSubmit={(e)=> {createNote(e)} }>
        <input name='title' type="text" placeholder='Title'  />
        <input name='discription' type="text" placeholder='Discription' />
        <button >Create Note</button>
      </form>
      </div>
     {
      value.map((elm)=>{
      return   <div className='notes'>
      

         <div className='titleAdjust'>
          {
         isEditing === elm._id ? ( 
         <input className='titleInput'
         placeholder='Write Title...'
         name='edit' type="text"  
        // onBlur={() => updateTitleNote(elm._id)}
        onChange={(e)=>{
        settitleval(e.target.value)
        
        }}
        onKeyDown={(e)=>{
        if(e.key === "Enter"){
         updateTitleNote(elm._id)
        }
        }}
        value={titleval}
         />)
         : (
          <p className='titlePara' onClick={()=>{handleTrueFalse(elm)}}>{elm.title}</p>
         )
        }


         {
         isDescriptionEditing === elm._id ? ( 
         <input className='discriptionInput'
         placeholder='Write Discription...'
         name='edit' type="text"  
        // onBlur={() => updateTitleNote(elm._id)}
        onChange={(e)=>{
        setdiscriptionval(e.target.value)
        
        }}
        onKeyDown={(e)=>{
        if(e.key === "Enter"){
         updateTitleNote(elm._id)
        }
        }}
        value={discriptionval}
         />)
         : (
          <p className='discriptionPara' onClick={()=>{handleTrueFalse(elm)}}>{elm.discription}</p>
         )
        }
         </div>

        

       <div className='buttons'>
        {/* Delete btn */}
           <button
           className='deleteBtn'
           onClick={() =>{
         deleteHandle(elm._id)
        }}>Delete</button>
        {/* edit btn */}
       <button
        className='editBtn'
       onClick={()=>{
        handleTrueFalse(elm)
        
       }}>
        Edit
       </button>
       </div>
      </div>
      })
    }

     
    </div>
  )
}

export default App
