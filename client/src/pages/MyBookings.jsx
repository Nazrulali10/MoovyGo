import { useEffect } from 'react'
import { useAppContext } from '../context/AppContext'
import BookingCard from '../components/BookingCard'


const MyBookings = () => {
    const {fetchMyBookings,myBookings} = useAppContext()
    useEffect(()=>{
       
     fetchMyBookings()
    },[])
  return (
    <div className='flex flex-col items-center min-h-[calc(100vh-5rem)] dark:bg-neutral-950 bg-gray-100 dark:text-white text-black pb-10'>
        <div className='flex flex-col items-center mt-10 '>
        <h1 className='text-2xl md:text-4xl'>My Bookings</h1>
        <div className="w-24 h-0.5 rounded-full bg-red-500 mt-3 "></div>
        </div>
        {
          myBookings?
          <div className='grid grid-cols-1 gap-4 mt-10 h-120 md:h-160 overflow-y-auto overflow-x-hidden  w-80 md:w-160  '>
            {myBookings.map((booking,i)=>(
                <div key={i}>
                <BookingCard booking={booking}/>
                </div>
            ))}
        </div>:<div className='h-screen flex justify-center items-center text-gray-400'>loading</div>
        }
       
    </div>
    
  )
}

export default MyBookings