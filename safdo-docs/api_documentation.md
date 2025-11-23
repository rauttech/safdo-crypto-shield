# Safdo Crypto Shield - API Documentation

**Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.**

## 🚀 Overview

Safdo Crypto Shield API provides comprehensive Web3 security services for the Polkadot ecosystem via GraphQL.

**Base URL:** `http://localhost:4000/graphql`  
**GraphQL Playground:** `http://localhost:4000/graphql`

---

## 🔐 Authentication

### Connect Wallet

Authenticate using Polkadot wallet signature.

**Mutation:**
```graphql
mutation ConnectWallet {
  connectWallet(
    address: "5FHneW46xGXgs5mMXobLx3rqBaUGJWMVbG3FQoRUasxxYzQ2"
    message: "Sign in to Safdo Crypto Shield"
    signature: "0x..."
  ) {
    user {
      id
      walletAddress
      createdAt
    }
    token
  }
}
```

**Response:**
```json
{
  "data": {
    "connectWallet": {
      "user": {
        "id": "cl9abc123",
        "walletAddress": "5FHneW46xGXgs5mMX...",
        "createdAt": "2025-11-23T10:00:00.000Z"
      },
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
  }
}
```

### Get Current User

**Query:**
```graphql
query Me {
  me {
    id
    walletAddress
    email
    createdAt
  }
}
```

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

### Logout

**Mutation:**
```graphql
mutation Logout {
  logout
}
```

---

## 🛡️ Security Scanning

### Initiate Security Scan

Start smart contract vulnerability scan.

**Mutation:**
```graphql
mutation InitiateScan {
  initiateSecurityScan(
    contractAddress: "5FHneW46xGXgs5mMX..."
    chain: "polkadot"
    contractCode: "pub fn transfer() { ... }"
  ) {
    id
    contractAddress
    chain
    status
    createdAt
  }
}
```

**Response:**
```json
{
  "data": {
    "initiateSecurityScan": {
      "id": "scan_abc123",
      "contractAddress": "5FHneW46xGXgs5mMX...",
      "chain": "polkadot",
      "status": "IN_PROGRESS",
      "createdAt": "2025-11-23T10:05:00.000Z"
    }
  }
}
```

### Get Scan Results

**Query:**
```graphql
query GetScanResults {
  getScanResults(scanId: "scan_abc123") {
    id
    contractAddress
    chain
    status
    riskScore
    findings
    completedAt
  }
}
```

**Response:**
```json
{
  "data": {
    "getScanResults": {
      "id": "scan_abc123",
      "status": "COMPLETED",
      "riskScore": 35,
      "findings": [
        {
          "severity": "HIGH",
          "title": "Unchecked External Call",
          "description": "External calls should be carefully validated",
          "recommendation": "Implement proper error handling"
        }
      ],
      "completedAt": "2025-11-23T10:06:00.000Z"
    }
  }
}
```

### Get My Scans

**Query:**
```graphql
query MyScans {
  getMyScans {
    id
    contractAddress
    chain
    status
    riskScore
    createdAt
  }
}
```

---

## 🌐 Polkadot Integration

### Get Account Balance

**Query:**
```graphql
query GetBalance {
  getBalance(
    network: "polkadot"
    address: "5FHneW46xGXgs5mMX..."
  )
}
```

**Response:**
```json
{
  "data": {
    "getBalance": "1234567890000000"
  }
}
```

### Get Network Health

**Query:**
```graphql
query NetworkHealth {
  getNetworkHealth(network: "polkadot") {
    status
    latency
    blockNumber
  }
}
```

**Response:**
```json
{
  "data": {
    "getNetworkHealth": {
      "status": "connected",
      "latency": 45,
      "blockNumber": 12345678
    }
  }
}
```

---

## 📤 IPFS Integration

### Upload to IPFS

**Mutation:**
```graphql
mutation UploadToIPFS {
  uploadToIPFS(
    content: "Smart contract audit report..."
    filename: "audit-report.json"
  ) {
    cid
    url
  }
}
```

**Response:**
```json
{
  "data": {
    "uploadToIPFS": {
      "cid": "bafybeiemxf5abjwjbikoz4mc3a3dla6ual3jsgpdr4cjr3oz3evfyavhwq",
      "url": "https://bafybeie....ipfs.w3s.link"
    }
  }
}
```

### Get Gateway URL

**Query:**
```graphql
query GetGatewayUrl {
  getGatewayUrl(cid: "bafybeiemxf5abjwjbikoz...")
}
```

---

## 📊 GraphQL Schema

### Types

```graphql
type User {
  id: ID!
  walletAddress: String!
  email: String
  createdAt: DateTime!
  updatedAt: DateTime!
}

type AuthPayload {
  user: User!
  token: String!
}

type SecurityScan {
  id: ID!
  contractAddress: String!
  chain: String!
  status: ScanStatus!
  riskScore: Int
  findings: JSON
  createdAt: DateTime!
  completedAt: DateTime
}

enum ScanStatus {
  PENDING
  IN_PROGRESS
  COMPLETED
  FAILED
}

type NetworkHealth {
  status: String!
  latency: Int!
  blockNumber: Int
}

type IpfsUploadResult {
  cid: String!
  url: String!
}
```

### Mutations

```graphql
type Mutation {
  # Authentication
  connectWallet(address: String!, message: String!, signature: String!): AuthPayload!
  logout: Boolean!
  
  # Security
  initiateSecurityScan(
    contractAddress: String!
    chain: String!
    contractCode: String
  ): SecurityScan!
  
  # IPFS
  uploadToIPFS(content: String!, filename: String!): IpfsUploadResult!
}
```

### Queries

```graphql
type Query {
  # Authentication
  me: User!
  
  # Security
  getScanResults(scanId: ID!): SecurityScan
  getMyScans: [SecurityScan!]!
  
  # Polkadot
  getBalance(network: String!, address: String!): String!
  getNetworkHealth(network: String!): NetworkHealth!
  
  # IPFS
  getGatewayUrl(cid: String!): String!
}
```

---

## 🚨 Error Handling

### Error Response Format

```json
{
  "errors": [
    {
      "message": "Invalid signature",
      "extensions": {
        "code": "UNAUTHENTICATED"
      }
    }
  ]
}
```

### Common Error Codes

| Code | Description |
|------|-------------|
| `UNAUTHENTICATED` | Invalid or missing JWT token |
| `FORBIDDEN` | User doesn't have permission |
| `BAD_USER_INPUT` | Invalid input parameters |
| `INTERNAL_SERVER_ERROR` | Server error |

---

## 🔑 Authorization

Protected endpoints require JWT token in Authorization header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Protected Endpoints:**
- `me` query
- `logout` mutation
- `initiateSecurityScan` mutation
- `getMyScans` query
- `uploadToIPFS` mutation

---

## 📦 Database Models

### User
- `id`: String (CUID)
- `walletAddress`: String (unique)
- `email`: String (optional, unique)
- `createdAt`: DateTime
- `updatedAt`: DateTime

### SecurityScan
- `id`: String (CUID)
- `contractAddress`: String
- `chain`: String
- `status`: Enum (PENDING | IN_PROGRESS | COMPLETED | FAILED)
- `riskScore`: Int (0-100)
- `findings`: JSON
- `userId`: String (foreign key)
- `createdAt`: DateTime
- `completedAt`: DateTime (optional)

### Session
- `id`: String (CUID)
- `userId`: String (foreign key)
- `token`: String (unique)
- `expiresAt`: DateTime
- `createdAt`: DateTime

---

## 🧪 Testing API

### Using GraphQL Playground

1. Navigate to `http://localhost:4000/graphql`
2. Use the interactive playground
3. Set headers in the header panel:
   ```json
   {
     "Authorization": "Bearer <your_token>"
   }
   ```

### Using cURL

```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "query": "query { me { id walletAddress } }"
  }'
```

---

## 🚀 Production Notes

### Environment Variables

Required for production:
- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET`: Strong secret key (256-bit recommended)
- `WEB3_STORAGE_TOKEN`: Web3.Storage API token
- `FRONTEND_URL`: Production frontend URL

### Rate Limiting

Implement rate limiting for:
- Authentication endpoints: 5 requests/minute
- Scan initiation: 10 scans/hour per user
- IPFS uploads: 20 uploads/hour per user

### Security Headers

API automatically sets:
- CORS headers for `FRONTEND_URL`
- Input validation and sanitization
- SQL injection prevention (Prisma ORM)

---

## 📚 Additional Resources

- **Prisma Schema:** `apps/api/prisma/schema.prisma`
- **GraphQL Schema:** Auto-generated from resolvers
- **Source Code:** `apps/api/src/`

---

**API Version:** 1.0.0  
**Last Updated:** November 23, 2025  
**Copyright:** © 2025 Deepak Raghunath Raut. All Rights Reserved.
