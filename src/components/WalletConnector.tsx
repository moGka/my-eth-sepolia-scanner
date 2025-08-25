import React from 'react';

interface WalletConnectorProps {
  wallet: {
    account: string | null;
    isConnected: boolean;
    isConnecting: boolean;
    error: string | null;
    connectWallet: () => Promise<void>;
    disconnectWallet: () => void;
  };
}

export const WalletConnector: React.FC<WalletConnectorProps> = ({ wallet }) => {
  const { account, isConnected, isConnecting, error, connectWallet, disconnectWallet } = wallet;

  return (
    <div className="">
      <div className="wallet-info">
        {error && <div className="error">{error}</div>}
        
        {isConnected ? (
          <>
            <p className='wallet-status-tips'>Connected to MetaMask</p>
            <div className="wallet-address">{account}</div>
          </>
        ) : (
          <p className='wallet-status-tips'>Please connect your MetaMask wallet to continue</p>
        )}
        <div>
          {isConnected ? (
            <button className="button" onClick={disconnectWallet}>
              Disconnect Wallet
            </button>
          ) : (
            <button
              className="button"
              onClick={connectWallet}
              disabled={isConnecting}
            >
              {isConnecting ? 'Connecting...' : 'Connect MetaMask'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};