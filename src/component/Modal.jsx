import React from "react";

const Modal = ({staus,setStatus,children})=>{
    return (
        <React.Fragment>
            {
                staus && (
    
                    <div className="flex justify-center items-center bg-black/30 absolute h-screen w-screen top-0 left-0">
                        <div className="min-h-auto w-3/4 bg-white shadow-[0_0_25px] shadow-red-500/50 rounded-xl p-4">{children}</div>
                    </div>
                )
            }
        </React.Fragment>
    )
}

export default Modal;