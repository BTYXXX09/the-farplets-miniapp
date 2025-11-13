import { useState } from "react";
import { useContract } from "@thirdweb-dev/react";
import { ethers } from "ethers";

const CONTRACT="0x76323B85A0485d70b2df57c462f7dcDDcE2c2ecd";

export default function MintBox(){
 const { contract } = useContract(CONTRACT);
 const [qty,setQty]=useState(1);
 const price=0.0005;

 const mint=async()=>{
   if(!contract) return;
   const total=(price*qty).toString();
   await contract.erc721.claim(qty,{ value: ethers.parseEther(total) });
   alert("Mint Success!");
 };

 return(
  <div className='w-full max-w-sm bg-[#1A113C] p-5 rounded-3xl text-center border border-[#D4AF37]/40'>
   <h3 className='text-lg text-[#D4AF37] font-bold mb-3'>Choose Quantity</h3>
   <div className='flex items-center justify-center gap-4 mb-4'>
    <button onClick={()=>setQty(q=>Math.max(1,q-1))} className='px-4 py-2 bg-[#21164A] rounded-lg'>-</button>
    <span className='text-2xl font-bold'>{qty}</span>
    <button onClick={()=>setQty(q=>Math.min(20,q+1))} className='px-4 py-2 bg-[#21164A] rounded-lg'>+</button>
   </div>
   <button onClick={mint} className='w-full py-4 bg-gradient-to-r from-[#5A2ABF] to-[#9F6BFF] rounded-2xl font-bold text-xl'>
    Mint Your Farplet
   </button>
  </div>
 );
}