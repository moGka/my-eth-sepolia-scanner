import React, { useState } from 'react';
import { ethers } from 'ethers';

interface TransferFormProps {
  wallet: {
    transferETH: (toAddress: string, amount: string) => Promise<any>;
  };
  onSuccess: () => void;
}

export const TransferForm: React.FC<TransferFormProps> = ({ wallet, onSuccess }) => {
  const [toAddress, setToAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [isTransferring, setIsTransferring] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!toAddress || !amount) {
      setError('Please fill in all fields');
      return;
    }

    if (!ethers.isAddress(toAddress)) {
      setError('Invalid Ethereum address');
      return;
    }

    try {
      setIsTransferring(true);
      const tx = await wallet.transferETH(toAddress, amount);
      setSuccess(`Transaction sent! Hash: ${tx.hash}`);
      setToAddress('');
      setAmount('');
      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Transfer failed');
    } finally {
      setIsTransferring(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}
      
      <div className="transfer-form">
        <div className="form-group">
          <label className="label" htmlFor="toAddress">
            Recipient Address
          </label>
          <input
            id="toAddress"
            type="text"
            className="input"
            value={toAddress}
            onChange={(e) => setToAddress(e.target.value)}
            placeholder="0x..."
            disabled={isTransferring}
          />
        </div>
        
        <div className="form-group">
          <label className="label" htmlFor="amount">
            Amount (ETH)
          </label>
          <input
            id="amount"
            type="number"
            step="0.001"
            min="0"
            className="input"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.001"
            disabled={isTransferring}
          />
        </div>
        
        <div className="form-group">
          <button
            type="submit"
            className="button"
            disabled={isTransferring}
          >
            {isTransferring ? 'Sending...' : 'Send ETH'}
          </button>
        </div>
      </div>
    </form>
  );
};