import { useState } from 'react';
import { ApolloProvider } from '@apollo/client';
import './App.css';
import { client } from './graphql/client';
import { useWallet } from './hooks/useWallet';
import { WalletConnector } from './components/WalletConnector';
import { TransferForm } from './components/TransferForm';
import { TransactionList } from './components/TransactionList';

function App() {
  const wallet = useWallet();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleTransferSuccess = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <ApolloProvider client={client}>
      <div className="app">
        <header className="header">
          <h1 className="title">My Ethereum Sepolia Scanner</h1>
        </header>

        <div className="section">
          <h2 className="section-title">Wallet Connection</h2>
          <WalletConnector wallet={wallet} />
        </div>

        {wallet.isConnected && (
          <div className="section">
            <h2 className="section-title">Transfer ETH</h2>
            <TransferForm wallet={wallet} onSuccess={handleTransferSuccess} />
          </div>
        )}

        <div className="section">
          <h2 className="section-title">Recent Transactions</h2>
          <TransactionList refreshTrigger={refreshTrigger} />
        </div>
      </div>
    </ApolloProvider>
  );
}

export default App;
