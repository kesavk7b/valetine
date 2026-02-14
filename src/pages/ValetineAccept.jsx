import { useState } from 'react';
import doggy from '../assets/doggy.png';
import whiteHeart from '../assets/white_heart.png';
import Modal from '../component/Modal';
import { useNavigate } from 'react-router-dom';
const ValetineAccept = ()=>{
    const [openModal, setOpenModal] = useState(false);
    const [ans,setAns] = useState("no");
    const navigate = useNavigate();


    const Answered = (ans)=>{
        setAns(ans)
        setOpenModal(true);
    }

    return (
        <div className="h-screen flex flex-col items-center justify-center p-2 text-center bg-[#FCF3F7] my-3">
            <h1 className="text-4xl font-bold mb-4 text-red-500">A Very serious Question...</h1>
            <p className="text-lg text-red-400">Think carefully. Your choice matters (a lot)</p>
            <img src={doggy} className='rounded-md m-12 w-54 border border-red-500' />
            <div className='flex justify-between items-center rounded-xl bg-red-500 text-white h-20 w-[70%] font-bold font-lg'>
                <div className='p-4'>
                    Will You be my Valetine?
                </div>
                <img className='w-14 p-2' src={whiteHeart} alt="" />
            </div>
            <button className='bg-green-500 text-white rounded-2xl h-12 w-32 m-2 font-bold' onClick={()=>Answered('yes')}>yes</button>
            <button className='rounded-2xl border border-red-500 text-red-500  h-10 w-32' onClick={()=>Answered('no')}>no</button>
            <div className='text-red-500 bg-red-100 rounded-lg mt-5 mb-2 text-center p-2 w-[90%]'>Decision is binding for 365 days</div>
            <Modal staus={openModal} setStatus={setOpenModal}>
                {
                    ans==='yes' && (
                        <div className=''>
                            <h2 className="text-2xl font-bold mb-4 text-pink-500">
                            You Just Made Me The Happiest Person 😭💖
                            </h2>

                            <p className="mb-6">
                            I promise to annoy you forever, make you smile,
                            and love you more every single day ❤️
                            </p>

                            <button
                            onClick={() => navigate("/contract")}
                            className="px-6 py-2 bg-pink-500 text-white rounded-lg hover:scale-105 transition"
                            >
                                See Your Surprise 🎁
                            </button>
                        </div>
                    )

                }
                {
                    ans==='no' && (
                            <div>
                                <h2 className="text-2xl font-bold text-red-500 mb-4">
                                Wait… WHAT? 😳
                                </h2>

                                <p className="mb-6">
                                I think your finger slipped.  
                                Try again and choose wisely 😌💖
                                </p>
                                <p className="text-sm text-gray-500 italic">
                                    Note: Selecting "No" is currently not supported by this love system 💘  
                                    Please try again 😜
                                </p>

                                <button
                                    onClick={() => setOpenModal(false)}
                                    className="px-6 py-2 bg-pink-500 text-white rounded-lg hover:scale-105 transition m-2"
                                >
                                    close
                                </button>

                            </div>
                    )
                }
            </Modal>
        </div>
    )
}

export default ValetineAccept;