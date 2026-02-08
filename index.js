var MnemonicWallet = require('@avalabs/avalanche-wallet-sdk').MnemonicWallet;
const fs = require("fs")
const wallet = require("ethereumjs-wallet").default

// Create a new wallet
let newMnemonic = MnemonicWallet.generateMnemonicPhrase()
let myWallet = MnemonicWallet.fromMnemonic(newMnemonic)

// let addressX = myWallet.getAddressX()
// let addressP = myWallet.getAddressP()
// let addressC = myWallet.getAddressC()


const pk = new Buffer.from(myWallet.evmWallet.getPrivateKeyHex(), 'hex') // replace by correct private key
const account = wallet.fromPrivateKey(pk)

// will be required to unlock/sign after importing to a wallet like MyEtherWallet
const password = "123"

account.toV3(password)
    .then(value => {
        const address = account.getAddress().toString('hex')
        // const file = `UTC--${new Date().toISOString().replace(/[:]/g, '-')}--${address}.json`
        const fileName = address.slice(0, 5) + "..." + address.slice(35);
        const fileAddr = `./src/${fileName}.txt`;
        const file = `./src/${fileName}.json`;
        const fileM = `./src/${fileName}_m.json`;
        fs.writeFileSync(fileAddr, address);
        fs.writeFileSync(file, JSON.stringify(value));
        fs.writeFileSync(fileM, newMnemonic.toString());
    });