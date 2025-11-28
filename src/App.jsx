import { BsFillSendFill } from "react-icons/bs"
import { useState, useRef, useEffect } from "react"
import { GoogleGenerativeAI } from "@google/generative-ai";
import Markdown from "react-markdown";


const App =()=> {
  const [loading, setLoading] = useState(false)
  const [userInput, setUserInput] = useState()
  const [chatHistory, setChatHistroy] = useState([])
  const chatEndRef = useRef(null)

  // initalialize gemini AI
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const sendMessageToGemini = async(e)=>{
  e.preventDefault()
  if(!userInput.trim()) return
  const userMessage = userInput
  const temMessageId = Date.now()
  // const result = await model.generateContent(userMessage)
  
  try {
    setChatHistroy((prev)=>[...prev, {id:temMessageId, type:"user", message:userMessage}])
    setLoading(true)
    setUserInput("")

    const history = chatHistory.map((msg)=>({
      role:msg.type ==="user"?"user":"model",
      parts:[{text: msg.message}]
    }))

    // start chat 
    const chat = model.startChat({history})
    // send message to gemini
    const result = await chat.sendMessage(userMessage)
    const response = await result.response
    const botMessage = response.text()

    // update history
    setChatHistroy((prev)=>[...prev.filter((msg)=>msg.id!==temMessageId), 
      {id: Date.now(), type:"user", message:userMessage},
      {id: Date.now() +1, type:"bot", message:botMessage}
    ]);

  } catch (error) {
    console.log("error during chat, ", error)
    setChatHistroy((prev)=>prev.filter((msg)=>msg.id===temMessageId));
    setChatHistroy((prev)=>[...prev, {id: Date.now(), type:"bot", message:"Sorry, I'm having trouble responding, please try again.",
    },
  ]);
  }finally{
    setLoading(false)
  }
}
  // auto-scrolling 
const scrollToBottom = ()=>{
  chatEndRef.current?.scrollIntoView({behavior:"smooth"})
}
useEffect(()=>{
  scrollToBottom()
},[chatHistory])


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
        <div className='max-w-3xl mx-auto'>
           {
            chatHistory.map((chat)=>(<div>
              <div className={`flex my-2 ${chat.type ==="user"? "justify-end": "justify-start"}`}>
                <div className={`max-w-[85%] rounded-lg p-3 ${chat.type==="user"? "bg-cyan-600 text-white ml-10": "bg-white text-gray-800 mr-10 shadow-md"}`}><Markdown>{chat.message}</Markdown></div>
                </div>
            </div>
            ))
          }
          {loading && 
          <div className="flex justify-start py-2">
            <div className="bg-white shadow-md rounded-lg p-3 mr-10">
            <div className="flex space-x-4 animate-pulse">
              <div className="w-2 h-2 bg-cyan-100 rounded-full"></div>
              <div className="w-2 h-2 bg-cyan-100 rounded-full"></div>
              <div className="w-2 h-2 bg-cyan-100 rounded-full"></div>
            </div>
            </div>
            </div>}
        </div>
        <div ref={chatEndRef}></div>
      </main>
       {/* input form */}
      
      <form className="fixed bottom-0 w-full bg-white border-t border-gray-200">
        <div className='container mx-auto p-4 max-w-3xl'>
          <div className='flex items-center space-x-2'>
            <input onChange={(e)=>setUserInput(e.target.value)}
            value={userInput}
             className='flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-cyan-600 focus:ring-1 focus:ring-ryan-600 disabled:opacity-50'
             type="text" placeholder='Type your message here...' disabled={loading} />
            <button  onClick={sendMessageToGemini} disabled={loading} className='p-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors duration-200 disabled:cursor-not-allowed'>
            {loading?(<div className="animate-spin"><BsFillSendFill className="w-5 h-5" /></div>):(<div><BsFillSendFill className="w-5 h-5" /></div>)}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default App