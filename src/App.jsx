import React, { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import Card from './compunents/Card'
const App = () => {
  const [userdata, setUserdata] = useState([])
  const [index, setindex] = useState(1)
  const getdata = async (elem) => {
    const copyimg = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=12`)
    setUserdata(copyimg.data)
  }
  useEffect(function () {
    getdata()
  }, [index])
  let printuserdata = <h3 className='text-gray-400 text-5xl  absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h3>
  if (userdata.length > 0) {
    printuserdata = userdata.map(function (elem, idx) {
      return <div key={idx}>
        <Card elem={elem} />
      </div>
    })
  }
  return (
    <div className=' bg-black overflow-auto h-screen p-19 text-white'>
      <div className='flex flex-wrap h-[86%] gap-5'>
        {printuserdata}
      </div>
      <div className="flex justify-center gap-6 items-center p-4">
        <button style={{ opacity: index == 1 ? 0.6 : 1 }} className='text-black p-2 rounded active:scale-50  cursor-pointer font-bold bg-amber-400 ' onClick={() => {
          if (index > 1) {
            setindex(index - 1)
            setUserdata([])
          }
        }}>PRIV</button>
        <h3>PAGE {index}</h3>
        <button className='text-black p-2 rounded active:scale-50  cursor-pointer font-bold bg-amber-400 '
          onClick={() => {
            setindex(index + 1)
            setUserdata([])
          }}>NEXT</button>
      </div>
    </div>
  )
}

export default App