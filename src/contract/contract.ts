export default {
  address: '0x4183f394a258e3F45827Fdf0bc3484e94C091121',
  api: [
    { "inputs": [], "stateMutability": "nonpayable", "type": "constructor" },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "from",
          "type": "address"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "to",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "timestamp",
          "type": "uint256"
        }
      ],
      "name": "Transfer",
      "type": "event"
    },
    {
      "inputs": [{ "internalType": "address", "name": "to", "type": "address" }],
      "name": "transferTo",
      "outputs": [],
      "stateMutability": "payable",
      "type": "function"
    }
  ]
}