import { ApolloClient, InMemoryCache, gql, createHttpLink } from '@apollo/client';

const SUBGRAPH_URL = 'https://api.studio.thegraph.com/query/119350/my-eth-sepolia-scaner/version/latest';

const httpLink = createHttpLink({
  uri: SUBGRAPH_URL,
});

export const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});

export const GET_TRANSFERS = gql`
  query transfers($first: Int = 10, $skip: Int = 0) {
    transfers(first: 5) {
      transactionHash
      blockNumber
      from
      to
      amount
      blockTimestamp
    }
  }
`;
