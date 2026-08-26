import { JsonRpcProvider, Mnemonic } from "ethers";
import { formatEther } from "ethers";
import { Wallet } from "ethers";

let provider = new JsonRpcProvider("https://ethereum-sepolia-rpc.publicnode.com")

let arrayseedphrase = []

for(let i = 0; i < 3;i++){
    let wallet = Wallet.createRandom()
    let WalletConnected = wallet.connect(provider)
    await provider.getBalance(WalletConnected.address)
        
    let Token = {
    address: wallet.address,
    seedphrase: wallet.mnemonic.phrase
    }

    arrayseedphrase.push(Token)
    
}



console.log(arrayseedphrase)


