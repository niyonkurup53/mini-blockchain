
# Mini Blockchain Project

## 1. Project Description
This project demonstrates how a simple blockchain works using JavaScript and Node.js.

It uses SHA-256 hashing to protect data integrity and Proof of Work to demonstrate block mining.

The project uses a coffee traceability example in Rwanda.

## 2. Project Objectives
- Create a simple blockchain.
- Generate SHA-256 hashes for blocks.
- Link blocks using previous hashes.
- Validate the blockchain.
- Demonstrate data tampering.
- Implement Proof of Work mining.
- Compare mining times at different difficulty levels.

## 3. Technologies Used
- JavaScript
- Node.js
- SHA-256
- Git and GitHub
- Visual Studio Code

## 4. Project Structure

mini-blockchain/
├── blockchain.js
└── README.md

## 5. How to Run the Project

### Requirements
Install Node.js on your computer.

### Steps
1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Open the terminal.
4. Run:

```bash
node blockchain.js
```

## 6. Testing Results

The project successfully demonstrates:

- Original blockchain validation: true
- Blockchain validation after tampering: false
- Proof of Work mining at difficulty levels 3, 4 and 5.

### Mining Time Results

| Difficulty | Mining Time |
|---|---:|
| 3 | 95 ms |
| 4 | 233 ms |
| 5 | 939 ms |

These are the measured results from the development computer.

## 7. Conclusion

This project demonstrates how blockchain technology uses hashing, linked blocks and Proof of Work to protect data integrity.

It also shows how changing information in a block can make the blockchain invalid.
