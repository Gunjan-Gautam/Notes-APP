import React, { useState } from 'react'

const Form = () => {
    const [title, setTitle] = useState('')
    const [details, setDetails] = useState('')
    const [task, setTask] = useState([])
    const submitHandler = (e) => {
        e.preventDefault()
        // console.log(title,details);
        const copyTask=[...task]
        copyTask.push({title,details})
        setTask(copyTask)
        // console.log(task);
        
        setTitle('')
        setDetails('')

    }
    const deleteTask=(idx)=>{
      const makeTask=[...task];
        makeTask.splice(idx,1)
        setTask(makeTask)
    }
    
    return (
        <div className='lg:flex w-full h-screen '>
            <form onSubmit={(e) => {
                submitHandler(e)
            }} className='flex lg:h-screen p-5 lg:w-1/2  flex-col gap-4 items-start'>
                <h1 className='text-4xl '>Add Notes</h1>
                {/* //Heading input */}
                <input className=' border-2 h-16 rounded px-5 py-2 w-full font-medium'
                    type="text"
                    placeholder='Enter notes heading'
                    value={title}
                    onChange={(e) => {
                        setTitle(e.target.value)


                    }}

                />
                {/* detailed input */}
                <textarea className='border-2 h-52 rounded px-5 py-2 w-full font-medium'
                    type="text"
                    placeholder='Enter Details'
                    value={details}
                    onChange={(e) => {
                        setDetails(e.target.value)
                    }}

                />

                <button className='bg-white h-17 active:scale-95 text-black rounded font-medium px-5 py-2 w-full'>Add Note</button>

                {/* <img className='h-50 ' src="https://static.vecteezy.com/system/resources/thumbnails/049/578/155/small/a-black-and-white-drawing-of-a-man-writing-png.png" alt="" /> */}

            </form>

            <div className='p-10 h-screen lg:w-1/2 border-l-2 bg-gray-900'>
                <h1 className='text-4xl '>Recent Notes</h1>
                <div className='mt-3 flex gap-5 overflow-auto h-full flex-wrap'>
                  {task.map(function(elem,idx){
                    return   <div key={idx} id='Notes' className="  flex flex-col  items-start justify-between relative h-52 w-40 rounded-2xl bg-cover overflow-auto pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] ">

                <div>
                    <h2 className=' text-xl mb-3 bg-linear-to-r from-black to-green-600 bg-clip-text text-transparent font-bold leading-tight'>{elem.title}</h2>

                        <p className='flex font-light items-center justify-center
                 bg-linear-to-r from-black to-black
                 bg-clip-text text-transparent'>{elem.details}</p>
                </div>

                 <button  onClick={()=>{
                    deleteTask(idx)
                 }} className=  'bg-red-500 w-full active:scale-95 cursor-pointer rounded py-1 '>Delete</button>
                    </div>
                    
                  })}

                </div>
            </div>
        </div>
    )
}

export default Form
