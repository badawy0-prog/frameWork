import React from 'react'

export default function Contacts() {
  return (
    <div>
    <div className=" bg-white min-h-screen flex flex-col items-center justify-center">
  <div class="w-full  px-48 bg-white min-h-screen flex flex-col items-center justify-center">
    
    
    <h2 class="text-4xl font-bold text-center text-slate-800 uppercase mb-8">Conatct Section</h2>
    
    
      <div class="flex flex-row justify-between align-middle mb-9 ">
            <div class="me-5 h-1 mt-1 w-40 bg-black"></div>
            <i class="fa-solid fa-star"></i>
            <div class="ms-5 mt-1  h-1 w-40 bg-black"></div>
          </div>

    <form class="space-y-4 w-full">

      
      <div className=' w-full '>
        <label class="block text-teal-500 font-medium mb-1">userName :</label>
        <input type="text" class="w-full px-4 py-2 border-b  focus:outline-none "/>
      </div>

      <div>
        <label class="block text-teal-500 font-medium mb-1">userAge :</label>
        <input type="text" class="w-full px-4 py-2 border-b  focus:outline-none "/>
      </div>

     
      <div>
        <label class="block text-teal-500 font-medium mb-1">userEmail :</label>
        <input type="email" class="w-full px-4 py-2 border-b  focus:outline-none "/>
      </div>

     
      <div>
        <label class="block text-teal-500 font-medium mb-1">userPassword :</label>
        <input type="password" class="w-full px-4 py-2 border-b  focus:outline-none "/>
      </div>

      
      <button type="submit" class="bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-6 rounded mt-4">
        send Message
      </button>
    </form>
  </div>
</div>
</div>
  )
}
