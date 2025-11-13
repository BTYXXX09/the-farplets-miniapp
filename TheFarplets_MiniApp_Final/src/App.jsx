import { ThirdwebProvider, useAddress, useContract } from "@thirdweb-dev/react";
import { Base } from "@thirdweb-dev/chains";
import Header from "./components/Header";
import FarpletCard from "./components/FarpletCard";
import SupplyBar from "./components/SupplyBar";
import MintBox from "./components/MintBox";

export default function App(){
 return(
  <ThirdwebProvider activeChain={Base}>
   <div className="min-h-screen bg-[#0E0B19] text-white p-6 flex flex-col items-center gap-6">
    <Header />
    <FarpletCard />
    <SupplyBar total={3333} minted={0}/>
    <MintBox />
   </div>
  </ThirdwebProvider>
 );
}