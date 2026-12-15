
const crypto = require("crypto");

// 1. Create a Block class
class Block {
    constructor(index, data, previousHash = "") {
        this.index = index;
        this.timestamp = Date.now();
        this.data = data;
        this.previousHash = previousHash;
        this.nonce = 0;
        this.hash = this.calculateHash();
    }

    // 2. Calculate SHA-256 hash
    calculateHash() {
        return crypto.createHash("sha256")
            .update(JSON.stringify({
                index: this.index,
                timestamp: this.timestamp,
                data: this.data,
                previousHash: this.previousHash,
                nonce: this.nonce
            }))
            .digest("hex");
    }

    // 3. Proof of Work mining
    mineBlock(difficulty) {
        const target = "0".repeat(difficulty);

        while (!this.hash.startsWith(target)) {
            this.nonce++;
            this.hash = this.calculateHash();
        }

        console.log("Block mined:", this.hash);
    }
}

// 4. Create the Blockchain class
class Blockchain {
    constructor(difficulty = 3) {
        this.chain = [];
        this.difficulty = difficulty;

        const genesisBlock = new Block(0, "Genesis Block");
        genesisBlock.mineBlock(this.difficulty);

        this.chain.push(genesisBlock);
    }

    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    // 5. Add a new block
    addBlock(data) {
        const newBlock = new Block(
            this.chain.length,
            data,
            this.getLatestBlock().hash
        );

        newBlock.mineBlock(this.difficulty);
        this.chain.push(newBlock);
    }

    // 6. Validate the blockchain
    isChainValid() {
        for (let i = 0; i < this.chain.length; i++) {
            const currentBlock = this.chain[i];

            if (currentBlock.hash !== currentBlock.calculateHash()) {
                return false;
            }

            if (!currentBlock.hash.startsWith("0".repeat(this.difficulty))) {
                return false;
            }

            if (i > 0) {
                const previousBlock = this.chain[i - 1];

                if (currentBlock.previousHash !== previousBlock.hash) {
                    return false;
                }
            }
        }

        return true;
    }
}

// 7. Create our coffee traceability blockchain
const coffeeChain = new Blockchain(3);

coffeeChain.addBlock("Batch 001: Farmer delivered 500 kg of coffee");
coffeeChain.addBlock("Batch 002: Cooperative verified 500 kg of coffee");
coffeeChain.addBlock("Batch 003: Processor received the coffee");

// 8. Display the original blockchain
console.log("\n========== ORIGINAL BLOCKCHAIN ==========");
console.log(JSON.stringify(coffeeChain.chain, null, 2));

console.log("\nIs the blockchain valid?");
console.log(coffeeChain.isChainValid());

// 9. Test blockchain tampering
console.log("\n========== TAMPERING TEST ==========");

// Array index 2 is the third block (index 0 is Genesis).
coffeeChain.chain[2].data = "Batch 002: Changed to 900 kg of coffee";

console.log("Is the blockchain valid after tampering?");
console.log(coffeeChain.isChainValid());

// 10. Test mining difficulty
console.log("\n========== MINING TIME TEST ==========");

for (const difficulty of [3, 4, 5]) {
    const testBlock = new Block(1, "Mining speed test");

    const startTime = Date.now();
    testBlock.mineBlock(difficulty);
    const endTime = Date.now();

    console.log(
        `Difficulty ${difficulty}: ${endTime - startTime} milliseconds`
    );
}
