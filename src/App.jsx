import { BsFillSendFill } from "react-icons/bs"
import { useState } from "react"
import { GoogleGenerativeAI } from "@google/generative-ai";

// initalialize gemini AI
const genAI = new GoogleGenerativeAI("AIzaSyDjA1e7lim_oWZUJ3pqhixO7cAUCuLb6q0");
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
const prompt = "Hello, how are you doing to day"
const result = await model.generateContent(prompt)
console.log(result.response.text())


const App =()=> {
  const [loading, setLoading] = useState(false)
  return (
    <div className='flex flex-col h-screen bg-gray-50'>
      {/* Header  */}
      <header className='bg-gradient-to-r from-blue-500 to-blue-400 shadow-lg fixed w-full top-0 z-10'>
        <div className='container mx-auto p-4'>
        <h1 className='text-2xl font-bold text-center text-white'>Waxbarasho AI</h1>
        </div>
      </header>
       {/* chat container */}
      <main className='container mx-auto px-4 pt-20 pb-24 flex-1 overflow-y-auto '>
        <div className='max-w-3xl mx-auto'>Hello</div>
      </main>
       {/* input form */}
      
      <form className="fixed bottom-0 w-full bg-white border-t border-gray-200">
        <div className='container mx-auto p-4 max-w-3xl'>
          <div className='flex items-center space-x-2'>
            <input 
             className='flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-cyan-600 focus:ring-1 focus:ring-ryan-600 disabled:opacity-50'
             type="text" placeholder='Type your message here...' disabled={loading} />
            <button disabled={loading} className='p-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors duration-200 disabled:cursor-not-allowed'>
            {loading?(<div className="animate-spin"><BsFillSendFill className="w-5 h-5" /></div>):(<div><BsFillSendFill className="w-5 h-5" /></div>)}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default App