import { useEffect, useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import { generateDate } from '../../utils/utils'


const Bookings = () => {
  const {bookings,fetchBookings,currency} = useAppContext()
  const [ownerSearch,setOwnerSearch] = useState(null)
  const [filteredBookings,setFilteredBookings] = useState([])

  useEffect(()=>{
    fetchBookings()
  },[])

  useEffect(()=>{
    if(ownerSearch?.length>0){
      setFilteredBookings(bookings.filter((booking)=>booking.name.toLowerCase().includes(ownerSearch?.toLowerCase())))
    }
    else{
      setFilteredBookings(bookings)
    }
  },[ownerSearch,bookings])



  return (
    <div className='flex flex-col w-full h-full py-3 px-30 gap-5 overflow-y-auto'>
      <div className='flex w-full items-center justify-center'>
     <input onChange={(e)=>setOwnerSearch(e.target.value)}  type='text' placeholder='Search by name...' className='w-80 py-2 rounded-full border dark:border-white dark:text-white px-5 caret-red-500'/>
      </div>
      <div className='flex flex-col gap-4'>
      {filteredBookings.map((item,i)=>(
        <div key={i} className='flex border border-gray-400 px-8 py-5  w-full text-xs rounded-md gap-10 items-center hover:border-red-500 dark:bg-gray-100 '>
          
            <img className='h-13 w-13' src='/images/bookingsdefault.png' />
         
          <div className='flex flex-col gap-1'>
            <p>Name : {item.userId.name}</p>
            <p>Movie : {item.movie.name}</p>
          </div>
           <div className='flex flex-col gap-1'>
            <p> Screen : {item.screen}</p>
            <p> Seats : {item.seats.join(',')}</p>
            <p>Ticket Price : {currency}{item.ticketPrice}/-</p>
          </div>
          <div className='flex'>
            <p>Show Date & Time: {item.time} {(item.date)}</p>
          </div>
        </div>
      ))}
      </div>

    </div>
  )
}

export default Bookings