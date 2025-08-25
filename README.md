# Ethereum Sepolia Scanner

一个基于 React + TypeScript 的以太坊 Sepolia 测试网扫描器，具有 MetaMask 钱包集成和 GraphQL 查询功能。

## 功能特性

- 🦊 **MetaMask 钱包连接**: 支持连接和断开 MetaMask 钱包
- 💸 **ETH 转账功能**: 在 Sepolia 测试网上进行 ETH 转账操作
- 📊 **交易记录查询**: 使用 GraphQL 从 The Graph 子图查询最新交易记录
- 🎨 **极简设计**: 参考 KoaJS 官网的简洁风格设计
- 📱 **响应式布局**: 支持桌面和移动端设备

## 技术栈

- **前端框架**: React 19 + TypeScript
- **状态管理**: React Hooks
- **GraphQL客户端**: Apollo Client
- **区块链交互**: Ethers.js
- **样式**: 纯 CSS (KoaJS 风格)

## 项目结构

```
src/
├── components/          # React 组件
│   ├── WalletConnector.tsx    # 钱包连接组件
│   ├── TransferForm.tsx       # 转账表单组件
│   └── TransactionList.tsx    # 交易列表组件
├── hooks/
│   └── useWallet.ts     # 钱包相关的自定义 Hook
├── graphql/
│   └── client.ts        # GraphQL 客户端配置
├── App.tsx              # 主应用组件
├── App.css              # KoaJS 风格样式
└── index.tsx            # 应用入口点
```

## 快速开始

### 前提条件

- Node.js 16+ 
- 安装了 MetaMask 浏览器扩展
- Sepolia 测试网的 ETH（用于 gas 费用）

### 安装步骤

1. 克隆项目
```bash
git clone <repository-url>
cd my-eth-sepolia-scaner
```

2. 安装依赖
```bash
npm install
```

3. 启动开发服务器
```bash
npm start
```

4. 在浏览器中打开 http://localhost:3000

### 获取 Sepolia 测试 ETH

- 访问 [Sepolia Faucet](https://sepoliafaucet.com/) 获取测试 ETH
- 或者使用 [Alchemy Sepolia Faucet](https://www.alchemy.com/faucets/ethereum-sepolia)

## 使用方法

1. **连接钱包**:
   - 点击 "Connect MetaMask" 按钮
   - 在 MetaMask 中确认连接请求
   - 确保切换到 Sepolia 测试网络

2. **发送 ETH**:
   - 连接钱包后，会显示转账表单
   - 输入接收地址（以 0x 开头的 42 字符地址）
   - 输入转账金额（ETH）
   - 点击 "Send ETH" 并在 MetaMask 中确认交易

3. **查看交易记录**:
   - 页面底部显示最近的交易记录
   - 记录包括交易哈希、发送方、接收方、金额和时间戳
   - 数据每 30 秒自动刷新

## 功能限制

由于这是一个学习项目，有以下限制：

- 仅支持 Sepolia 测试网络
- GraphQL 查询使用公共 The Graph 端点（可能有速率限制）
- 界面相对简单，专注于核心功能实现
- 没有复杂的错误处理和用户体验优化

## 设计理念

界面设计参考了 KoaJS 官网的简洁风格：

- **配色方案**: 
  - 主背景: 纯白 (#ffffff)
  - 文本: 深灰 (#33333d)  
  - 链接: 清新蓝 (#33a0c0)
  - 边框: 浅灰 (#eee)

- **布局特点**:
  - 极简主义设计，去除冗余元素
  - 良好的内容层次感
  - 现代感的卡片式布局
  - 优雅的阴影和圆角

## 开发命令

```bash
npm start      # 启动开发服务器
npm run build  # 构建生产版本
npm test       # 运行测试
npm run eject  # 弹出 Create React App 配置（不可逆）
```

## 贡献

这是一个学习项目，欢迎提出改进建议！

## 许可证

MIT License
