import { useNavigate } from 'react-router-dom';
import heart from '../assets/heart.png';  
import lock from '../assets/lock.png';  
const Home = ()=>{
    const navigate = useNavigate();
    return (
        <div className="h-screen flex flex-col items-center p-2 text-center bg-[#FCF3F7]  bg-gradient-to-br from-rose-100 via-pink-200 to-fuchsia-200">
            <h1 className="text-4xl font-bold mb-4">Special Message For You My Love</h1>
            <p className="text-xl">Touch the  heart to reveal your special  suprise</p>
            <div className="mt-24 relative">
                <img src={heart} alt="heart" className="w-72" />
                <div 
                    className='absolute top-1/2 left-[45%] -translate-x-1/2 -translate-y-1/2 w-20'
                    onClick={() => navigate("/accept")}
                >
                    <img  className='w-20' src={lock} alt="lock" /> 
                    <p className='text-white tect-bold m-0'>Open Your valetine</p>
                </div>
            </div>
            <p className="text-red-600 font-bold mt-10 
               bg-pink-500/20 backdrop-blur-sm
               p-4 rounded-2xl w-[86%] text-center
               shadow-[0_0_25px_rgba(236,72,153,0.5)]">
            Happy Valentine’s Day, My Love 💘
            </p>


        </div>
    )
}

export default Home;