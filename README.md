# 🏥 Blockchain Patient Record Management System

A **Blockchain-based Patient Record Management System** built on **Hyperledger Fabric** that enables secure, tamper-proof storage and controlled sharing of medical records among patients, hospitals, and doctors.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Key Features](#key-features)
- [Record Structure](#record-structure)
- [Smart Contract Functions](#smart-contract-functions)
- [Setup & Installation](#setup--installation)
- [CLI Demo Commands](#cli-demo-commands)
- [Security Model](#security-model)
- [Future Enhancements](#future-enhancements)
- [Author](#author)
- [License](#license)

---

## 🏥 Overview

This system leverages a permissioned blockchain to ensure patients retain **full control** over who can access their medical data. Records are stored as tamper-proof metadata on-chain, while actual files can reside off-chain (cloud/IPFS).

---

## 🎯 Problem Statement

Traditional healthcare systems suffer from:

- Fragmented medical records across institutions
- Lack of patient control over personal health data
- Risk of data tampering and unauthorized access
- Poor interoperability between hospitals

This project addresses these issues using **Hyperledger Fabric** — a permissioned blockchain framework designed for enterprise use.

---

## ⚙️ Technology Stack

| Component | Technology |
|-----------|------------|
| Blockchain | Hyperledger Fabric |
| Smart Contract | Fabric Chaincode (Node.js) |
| Language | JavaScript |
| Runtime | Node.js |
| Containerization | Docker & Docker Compose |
| CLI Tools | Fabric Peer CLI |
| OS | WSL / Linux |

---

## 🧱 System Architecture

```
Patient / Hospital / Doctor
            │
            ▼
      Backend (CLI/API)
            │
            ▼
   Hyperledger Fabric Network
      ├── Peer Org1
      ├── Peer Org2
      ├── Orderer
      └── Ledger (Blockchain + World State)
```

---

## 🔑 Key Features

### 👤 Patient
- Upload medical record metadata
- View own records
- Grant access to hospitals
- Revoke access at any time

### 🏥 Hospital
- Request access to patient records
- View records after patient approval

### 👨‍⚕️ Doctor
- View patient records
- Add medical notes for reference

### 🔒 Blockchain Benefits
- Tamper-proof storage
- Immutable audit trail
- Decentralized trust
- Fine-grained access control

---

## 📦 Record Structure

Each record stored on the blockchain contains:

```json
{
  "recordId": "recDemo",
  "patientId": "patient1",
  "fileHash": "hashABC",
  "fileName": "bloodtest.pdf",
  "accessList": [],
  "notes": [],
  "createdAt": "timestamp"
}
```

> **Note:** Only metadata and file hash are stored on-chain. Actual files are stored off-chain (e.g., IPFS or cloud storage).

---

## 🧠 Smart Contract Functions

### 📄 Record Management
```
createRecord(recordId, patientId, fileHash, fileName)
readRecord(recordId)
```

### 🔐 Access Control
```
requestAccess(recordId, hospitalId)
grantAccess(recordId, hospitalId)
revokeAccess(recordId, hospitalId)
```

### 📝 Doctor Notes
```
addNotes(recordId, doctorId, note)
```

### 📜 Audit Trail
```
getHistory(recordId)   // Retrieves full transaction history
```

---

## 🚀 Setup & Installation

### Prerequisites

Ensure the following are installed before proceeding:

- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)
- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)
- WSL / Linux environment
- Hyperledger Fabric binaries

### 1️⃣ Clone the Repository

```bash
git clone <repo-url>
cd <repo-folder>
```

### 2️⃣ Start the Fabric Network

```bash
cd fabric-samples/test-network
./network.sh up createChannel -c mychannel -ca
```

### 3️⃣ Deploy the Chaincode

```bash
./network.sh deployCC \
  -ccn medical \
  -ccp /path/to/medical-chaincode \
  -ccl javascript \
  -ccv 1.0
```

### 4️⃣ Set Environment Variables

```bash
. scripts/envVar.sh
setGlobals 1
```

---

## 🧪 CLI Demo Commands

**Create Record**
```bash
peer chaincode invoke ... -c '{"function":"createRecord","Args":["recDemo","patient1","hashABC","bloodtest.pdf"]}'
```

**Request Access**
```bash
peer chaincode invoke ... -c '{"function":"requestAccess","Args":["recDemo","hospitalA"]}'
```

**Grant Access**
```bash
peer chaincode invoke ... -c '{"function":"grantAccess","Args":["recDemo","hospitalA"]}'
```

**Add Doctor Notes**
```bash
peer chaincode invoke ... -c '{"function":"addNotes","Args":["recDemo","doctor1","Patient stable"]}'
```

**Revoke Access**
```bash
peer chaincode invoke ... -c '{"function":"revokeAccess","Args":["recDemo","hospitalA"]}'
```

**Read Record**
```bash
peer chaincode query -C mychannel -n medical -c '{"Args":["readRecord","recDemo"]}'
```

**View Full History**
```bash
peer chaincode query -C mychannel -n medical -c '{"Args":["getHistory","recDemo"]}'
```

---

## 🔐 Security Model

- **Permissioned blockchain** — only authorized participants can join the network
- **Identity via Fabric CA** — certificate-based authentication for all users
- **Multi-organization endorsement** — transactions require approval from multiple orgs
- **Patient-controlled access** — only the patient can grant or revoke record access

---

## 🌟 Future Enhancements

- REST API backend using Node.js + Fabric SDK
- Web or mobile frontend for user-friendly interaction
- IPFS / cloud integration for off-chain file storage
- Role-based authentication and authorization
- Emergency access mechanisms for critical care scenarios

---

## 👨‍💻 Author

**Hari Prasanna M**  
Computer Science & Engineering Student

---

## 📜 License

This project is intended for **educational and research purposes** only.
