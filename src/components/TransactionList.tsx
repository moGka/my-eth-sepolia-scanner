import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_TRANSFERS } from '../graphql/client';
import { ethers } from 'ethers';

interface TransactionListProps {
  refreshTrigger: number;
}

interface Transaction {
  transactionHash: string;
  from: string;
  to: string;
  amount: string;
  blockNumber: string
  blockTimestamp: string
}

interface TransfersQueryData {
  transfers: Transaction[];
}

export const TransactionList: React.FC<TransactionListProps> = ({ refreshTrigger }) => {
  const { loading, error, data, refetch } = useQuery<TransfersQueryData>(GET_TRANSFERS, {
    variables: { first: 20 },
    pollInterval: 0,
  });

  React.useEffect(() => {
    if (refreshTrigger > 0) {
      refetch();
    }
  }, [refreshTrigger, refetch]);

  const refresh = () => {
    refetch();
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatTxHash = (address: string) => {
    return `${address.slice(0, address.length*0.3)}...${address.slice(-6)}`;
  };

  const formatValue = (value: string) => {
    try {
      return `${parseFloat(ethers.formatEther(value)).toFixed(4)} ETH`;
    } catch {
      return '0 ETH';
    }
  };

  function formatTimestampDiff(timestamp: string) {
    const now = Date.now();
    
    // 确保传入的时间戳是毫秒级别
    // 如果是10位数字，认为是秒级时间戳，需要转换为毫秒
    const inputTimestamp = timestamp.toString().length === 10 
      ? Number(timestamp) * 1000 
      : timestamp;

    // 计算时间差（毫秒）
    const diff = now - Number(inputTimestamp);
    // 如果是未来时间，返回特殊提示
    if (diff < 0) {
      return 'in the future';
    }
    // 转换为秒
    const seconds = Math.floor(diff / 1000);
    // 不足1分钟
    if (seconds < 60) {
      return `${seconds} sec ago`;
    }
    // 转换为分钟
    const minutes = Math.floor(seconds / 60);
    // 不足1小时
    if (minutes < 60) {
      return `${minutes} mins ago`;
    }
    // 转换为小时
    const hours = Math.floor(minutes / 60);
    // 超过1小时
    return `${hours} hours ago`;
  }


  if (loading) {
    return <div className="loading">Loading transactions...</div>;
  }

  if (error) {
    return (
      <div className="error">
        Failed to load transactions. Using mock data for demonstration.
        <div className="records-list" style={{ marginTop: '20px' }}>
          <div className="record-item">
            <div className="record-hash">0x1234...abcd</div>
            <div>
              <div>From: <span className="record-address">0xabcd...1234</span></div>
              <div>To: <span className="record-address">0x5678...efgh</span></div>
            </div>
            <div className="record-value">0.1000 ETH</div>
            <div className="record-timestamp">{new Date().toLocaleString()}</div>
          </div>
          <div className="record-item">
            <div className="record-hash">0x5678...efgh</div>
            <div>
              <div>From: <span className="record-address">0x9999...1111</span></div>
              <div>To: <span className="record-address">0x2222...3333</span></div>
            </div>
            <div className="record-value">0.0500 ETH</div>
            <div className="record-timestamp">{new Date(Date.now() - 60000).toLocaleString()}</div>
          </div>
        </div>
      </div>
    );
  }

  const transactions: Transaction[] = data?.transfers || [];

  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <p>No transactions found</p>
        <small>Recent transaction data will appear here</small>
      </div>
    );
  }

  return (
    <div>
      <button className='refresh-button' onClick={ refresh }>🔄 Refresh</button>
      <div className="records-list">
      {transactions.map((tx: Transaction) => (
        <div key={tx.transactionHash} className="record-item">
          <div className="record-hash">
            <span className='record-title'>TxHash: </span>{formatTxHash(tx.transactionHash)}
          </div>
          <span className='record-time-diff'>{formatTimestampDiff(tx.blockTimestamp)}</span>
          <div><span className='record-title'>From: </span><span className="record-address">{formatAddress(tx.from)}</span></div>
          <div><span className='record-title'>To: </span><span className="record-address">{formatAddress(tx.to)}</span></div>
          <div className="record-value">
            {formatValue(tx.amount)}
          </div>
          <div className="record-timestamp">
          </div>
        </div>
      ))}
    </div>
    </div>
  );
};