import { useCallback, useState,useEffect,useRef } from 'react'



function App() {
  const [length,setLength]=useState(8); 
  const [numberAllowed, setNumberAllowed]=useState(false);
  const [charAllowed,setCharAllowed]=useState(false);
  const [password, setPassword]=useState("")

  //useRef hook
  const passwordRef=useRef(null)

  const passwordGenerator= useCallback(()=>{
    let pass="";
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if(numberAllowed)str+="123456789";
    if(charAllowed)str+="!#$%&'()*+,-./:;<=>?";

    for(let i=1;i<=length;i++){
      let charIndex=Math.floor(Math.random()*str.length)
      pass+=str.charAt(charIndex);
    }
    setPassword(pass);

  },[length,numberAllowed,charAllowed])

  const copyPasswordToClipboard=useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect( ()=> {passwordGenerator()}, [length,numberAllowed,charAllowed])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 py-3 text-orange-600 bg-gray-700'>
        <h1 className='text-white text-center mb-5  mt-1.5 text-2xl'>Password Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input 
              type="text"
              value={password}
              className="outline-none w-full py-1 px-3 bg-white "
              placeholder="Password"
              readOnly
              ref={passwordRef}
          />
          <button onClick={copyPasswordToClipboard}className='outline-none bg-blue-700 text-white px-3 py-0.5 cursor-pointer shrink-0 hover:bg-blue-500'>copy</button>
        </div>
        <div className='flex text-xs gap-x-5 mx-2'>
          <div className='flex items-center gap-x-2 mr-2'>
              <input 
              type="range"
              min={6}
              max={100}
              value={length}
              className='cursor-pointer'
              onChange={(e)=>{setLength(e.target.value)}}
              />
              <label>Length: {length}</label>
          </div>
          <div className='flex items-center gap-x-2'>
              <input 
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              onChange={()=>setNumberAllowed((prev)=>!prev)}
              />
              <label>Numbers</label>
          </div>
          <div className='flex items-center gap-x-2'>
              <input 
              type="checkbox"
              defaultChecked={charAllowed}
              id="charInput"
              onChange={()=>setCharAllowed((prev)=>!prev)}
              />
              <label>Characters</label>
          </div>

        </div>
      </div>
    </>
  )
}

export default App
