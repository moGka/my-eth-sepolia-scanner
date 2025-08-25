import { useState, useEffect } from 'react';
import { ethers } from 'ethers';

import Contract from '../contract/contract'

interface WalletState {
  account: string | null;
  provider: ethers.BrowserProvider | null;
  signer: ethers.JsonRpcSigner | null;
  contract: ethers.Contract | null,
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
}

declare global {
  interface Window {
    ethereum?: any;
  }
}

export const useWallet = () => {
  const [wallet, setWallet] = useState<WalletState>({
    account: null,
    provider: null,
    signer: null,
    contract: null,
    isConnected: false,
    isConnecting: false,
    error: null,
  });

  const connectWallet = async () => {
    if (!window.ethereum) {
      setWallet(prev => ({
        ...prev,
        error: '请安装MetaMask!'
      }));
      return;
    }

    try {
      setWallet(prev => ({ ...prev, isConnecting: true, error: null }));

      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(Contract.address, Contract.api, signer)

      setWallet({
        account: accounts[0],
        provider,
        signer,
        contract,
        isConnected: true,
        isConnecting: false,
        error: null,
      });
    } catch (error: any) {
      setWallet(prev => ({
        ...prev,
        isConnecting: false,
        error: error.message || 'Failed to connect wallet',
      }));
    }
  };

  const disconnectWallet = () => {
    setWallet({
      account: null,
      provider: null,
      signer: null,
      contract: null,
      isConnected: false,
      isConnecting: false,
      error: null,
    });
  };

  useEffect(() => {
    if (window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnectWallet();
        } else if (accounts[0] !== wallet.account) {
          setWallet(prev => ({
            ...prev,
            account: accounts[0],
          }));
        }
      };

      const handleChainChanged = () => {
        window.location.reload();
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, [wallet.account]);

  const transferETH = async (toAddress: string, amount: string) => {
    if (!wallet.signer) {
      throw new Error('钱包未连接');
    }

    if (!wallet.contract) {
      throw new Error('未配置合约');
    }
    if (!wallet.provider) {
      throw new Error('未配置Provider');
    }
    const balance = await wallet.provider.getBalance(await wallet.signer.getAddress());
    console.log("当前余额:", ethers.formatEther(balance), "ETH");

    try {
      console.log(`to address: ${toAddress} value: ${ethers.parseEther(amount)}`)
      const tx = await wallet.contract.transferTo(toAddress,{
        value: ethers.parseEther(amount),
      });

      return tx;
      
    } catch (error: any) {
      throw new Error(error.message || 'Transfer failed');
    }
  };

  return {
    ...wallet,
    connectWallet,
    disconnectWallet,
    transferETH,
  };
};