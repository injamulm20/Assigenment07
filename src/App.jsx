import { Suspense, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './App.css'
import BannerSection from './Components/BannerSection'
import Footer from './Components/Footer'
import MainSection from './Components/MainSection'
import Navbar from './Components/Navbar'



const fetchData = fetch("data.json")
  .then(res => res.json())

  
function App() {
  const [count , setCount]= useState(0)
  const [showStatus, setShowStatus]= useState([])
 
  const handelStatus=(task)=>{
    const newStatus = [...showStatus , task]
    setShowStatus(newStatus)
    ticketHandelClick()
  }
  const [resolvedCount, setResolvedCount] = useState(0)
  const ticketHandelClick =()=>{
    setCount(count+1)
    toast.success('In Progress!');
  }
  
  const handelResolvedcount =()=>{
    setResolvedCount(resolvedCount+1)
    setCount(count-1)
    toast.success('Complete!');
  }


  const [resolveddata , setResolvedData]=useState([])
  const handelResolvdData=(completeTask)=>{
    const newData= [...resolveddata, completeTask]
    setResolvedData(newData)
    handelResolvedcount()
    const filtered = showStatus.filter(data=>data.id !== completeTask.id)
    setShowStatus(filtered)

    
  }

  return (
    <div className='bg-gray-100'>
      <Navbar></Navbar>
      <ToastContainer></ToastContainer>
      <BannerSection count={count} resolvedCount={resolvedCount}></BannerSection>
      <Suspense fallback={<p>Loding....</p>}>
        <MainSection fetchData={fetchData} showStatus={showStatus} handelResolvedcount={handelResolvedcount} handelStatus={handelStatus} resolveddata={resolveddata} handelResolvdData={handelResolvdData}></MainSection>
      </Suspense>
      <Footer></Footer>
    </div>
  )
}

export default App
