export default function SupplyBar({total, minted}){
 const pct=(minted/total)*100;
 return(
  <div className='w-full max-w-sm bg-[#21164A] p-5 rounded-3xl text-center shadow-lg'>
   <h3 className='text-lg font-bold text-[#D4AF37]'>Supply</h3>
   <p className='text-purple-200'>{minted} / {total} Minted</p>
   <div className='w-full bg-purple-900 h-3 rounded-full mt-3'>
    <div className='bg-[#D4AF37] h-3 rounded-full' style={{width:`${pct}%`}}/>
   </div>
  </div>
 );
}