const mineflayer = require('mineflayer')
const crypto = require('crypto')
const prompt = require('prompt-sync')();
const fs = require('fs');
const dayjs = require('dayjs');
const ip = require('ip');
const localIp = ip.address();
let money;
let moneyprevious;
let signtimegate = '';
let accessibleip ='fe80::a894:945a:c4f3:8e2e';
let addcrypto = '';

require('dns').lookup(require('os').hostname(), function (err, add, fam) {
  let addcrypto = ''; 
  if (add !== accessibleip) {
    const encryptionKey = crypto.randomBytes(32);
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv('aes-256-cbc', encryptionKey, iv);
    let addcrypto = ''; 
  
    addcrypto = cipher.update(add, 'utf8', 'hex');
    addcrypto += cipher.final('hex');
  
    console.log("確認已經購買者請回傳此段消息(在目錄下有一個verify.txt)給作者換新檔案!:" + addcrypto);
    console.log("你不被允許使用，請購買使用權限或者詢問作者DC:fxengjau，若已購買者，請詢問作者獲取新憑證檔案");
  
    fs.appendFile('verify.json', addcrypto, (err) => {
      if (err) {
        console.error('追加文件出錯：', err);
      } else {
        console.log('已成功追加到文件中。');
      }
      process.exit();
    });
  } else {
    console.log("憑證驗證成功!歡迎使用");
  }
  
});
console.log("此bot為LFY(作者暱稱)版權所有，為一人之創作，請勿做任何違法破解行為，否則侵權必究");
console.log("版本號:1.0.2-stable，對賭廢土伺服器專用版本(2023.10.01 - released)");
console.log("請將按鈕放於北方，否則請找開發者");
let ancontentValue = "";
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

///////////////////////////////////////////////////////////////////////////////////
//解密方法decrypto solution//
//const decipher = crypto.createDecipheriv('aes-256-cbc', encryptionKey, iv);
//let decryptedData = decipher.update(addcrypto, 'hex', 'utf8');
//decryptedData += decipher.final('utf8');

//console.log('解密密碼:', decryptedData);


//////////////////////////////////////////////////////////////////////////////////
let acc = '';
let pwd = '';
let jsonData;
let signupname = '';
let signmoney = 0;

try {
  let data = fs.readFileSync('mainsetting.json', 'utf8');
  jsonData = JSON.parse(data);
} catch (err) {
  console.error('讀取檔案時發生錯誤:', err);
  return;
}

let uplimit = jsonData.uplimit;
acc = jsonData.acc;
pwd = jsonData.pwd;
let downlimit = jsonData.downlimit;
signmoney = jsonData.signmoney;
signtimegate = jsonData.signtimegate;
function getCurrentTime() {
  return dayjs().format('YYYY-MM-DD HH:mm:ss');
}

let betrecordfordiscord = '';
const { Client, GatewayIntentBits,REST } = require('discord.js');
const { Routes } = require('discord-api-types/v9')
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ]
}); 
fs.readFile('discordsetting.json', 'utf8', (err, data) => {
  if (err) {
    console.error('讀取檔案時發生錯誤:', err);
    return;
  }
  try {
    
    const jsonData = JSON.parse(data);
    const discordtoken = jsonData.token;

    if (discordtoken === null){
      console.log("你還沒放入你的discord機器人令牌(token)")
    }
    else{
      client.login(discordtoken);
      client.on('ready', () => {
        console.log(`機器人已經上線: ${client.user.tag}!`);
        setInterval(() => {
          fs.readFile('betrecord.json', 'utf8', (err, data) => {
            if (err) {
              console.error('讀取檔案時發生錯誤:', err);
              return;
            }
       
            betrecordfordiscord = data;
          });
        }, 1);
      });
      client.on('messageCreate', message => {
        if (message.content === '!!列出所有的對賭紀錄') {
   
          const chunks = betrecordfordiscord.match(/[\s\S]{1,2000}/g) || [];

          chunks.forEach((chunk, index) => {
      
            message.reply(chunk);
          });
        }
      });
      
    }
  } catch (error) {
    console.error('解析 JSON 時發生錯誤:', error);
  }
});








let recordCount = 0; 

function appendChatLog(record) {
  if (record) {

    const currentTime = getCurrentTime();


    const logRecord = `${currentTime} ${record}\n`;

    fs.appendFileSync('betrecord.json', logRecord);

    recordCount++;
  }
}


  
  setInterval(appendChatLog, 1);

  const bot = mineflayer.createBot({
    host: 'jp.mcfallout.net', // minecraft server ip
    username: acc, //username or email, switch if you want to change accounts
    auth: 'microsoft', // for offline mode servers, you can set this to 'offline'
    port: 25565,                // only set if you need a port that isn't 25565
    version: '1.20.1',             // only set if you need a specific version or snapshot (ie: "1.8.9" or "1.16.5"), otherwise it's set automatically
    password: pwd   //set if you want to use password-based auth (may be unreliable). If specified, the `username` must be an email
  })

  function triggerTargetBlock() {
    const targetBlockPos = bot.entity.position.offset(0, 2, -1).floored();
    const targetBlock = bot.blockAt(targetBlockPos);
    if (targetBlock) {
      bot.activateBlock(targetBlock);
    } else {
      console.log('未找到目標方塊，請將機器人位置擺好');
    }
  }

  function distance(pos1, pos2) {
    return Math.sqrt(Math.pow(pos1.x - pos2.x, 2) + Math.pow(pos1.z - pos2.z, 2));
    
  }

  fs.readFile('announcement.json', 'utf8', (err, data) => {
    if (err) {
      console.error('讀取檔案時發生錯誤:', err);
      return;
    }
    try {
      const jsonData = JSON.parse(data);
      ancontentValue = jsonData.ancontent;
    } catch (error) {
      console.error('解析 JSON 時發生錯誤:', error);
    }
  });
  let joinedAlphanumeric = '';
  let alphanumericMatch = '';
  let suffix = '';
  let moneyMatch = '';
  let moneyint = '';
  function announce() {
    bot.chat(ancontentValue)
  }
  setInterval(announce, 10000);


let messages = [];
let processing = false;
let moneyValues = []; 

bot.on('message', (message) => {
  messages.push(message);
  processMessages();
});
async function processMessages() {
  if (processing || messages.length === 0) return;

  processing = true;
  let message = messages.shift();


  const messageText = message.toString();
  console.log('\x1b[36m'+getCurrentTime()+'\x1b[0m ' + messageText);
  appendChatLog(messageText);
  const prefix = '[系統] 您收到了 ';

  if (messageText.startsWith(prefix) && messageText.length > prefix.length) {
    suffix = messageText.slice(prefix.length);
    alphanumericMatch = suffix.match(/^[a-zA-Z0-9_]*/);
    moneyMatch = messageText.match(/轉帳的\s*([\d,]+)/g);
  
    if (moneyMatch) {
      for (let i = 0; i < moneyMatch.length; i++) {
          money = moneyMatch[i].replace(/[^\d]/g, '');
          moneyprevious = money; 
          console.log(money);
          triggerTargetBlock();
      }
    }
  
    if (alphanumericMatch) {
      joinedAlphanumeric = alphanumericMatch[0];
    }
  }
  
  

  
  if (messageText.startsWith('[領地]') && messageText.includes('今日簽到')){
    let firstDash = messageText.indexOf('-');
    let secondDash = messageText.indexOf('-', firstDash + 1);
    if (firstDash !== -1 && secondDash !== -1) {
      let signupname = messageText.substring(firstDash + 1, secondDash);
  
      fs.readFile('signdaily.json', 'utf8', (err, data) => {
        if (err) {
          console.error('讀取檔案時發生錯誤:', err);
          return;
        }
  
        let jsonData = JSON.parse(data);
  
if (jsonData[signupname]) {
  let now = new Date();
  let signupTime = new Date(jsonData[signupname]);
  let timeDiff = now - signupTime;
  let diffInHours = timeDiff / (1000 * 60 * 60);

  if (diffInHours < signtimegate) {
    bot.chat('&a你已經簽到過了!下次再來吧');
  } else {
    jsonData[signupname] = now.toISOString();
    bot.chat("簽到成功!");
    bot.chat("/pay "+signupname+" "+signmoney);
    fs.writeFile('signdaily.json', JSON.stringify(jsonData), err => {
      if (err) console.error('寫入檔案時發生錯誤:', err);
    });
  }
} else {
  let now = new Date();
  jsonData[signupname] = now.toISOString();
  bot.chat("簽到成功!");
  bot.chat("/pay "+signupname+" "+signmoney);
  fs.writeFile('signdaily.json', JSON.stringify(jsonData), err => {
    if (err) console.error('寫入檔案時發生錯誤:', err);
  });
}

        
      });
    }
  }
  
function handleBet(messageText, money, joinedAlphanumeric, moneyprevious, uplimit, downlimit) {
  moneyprevious = parseInt(moneyprevious);

  if (moneyprevious === 0) {
    bot.chat('請下注慢些，抱歉!');
    bot.chat('/pay ' + joinedAlphanumeric + ' ' + money);
  } else if (moneyprevious > uplimit) {
    bot.chat('你不能下注超過' + uplimit + '元(含)');
    bot.chat('/pay ' + joinedAlphanumeric + ' ' + moneyprevious);
  } else if (moneyprevious < downlimit) {
    bot.chat('你不能下注低於' + downlimit + '元(含)');
    bot.chat('/pay ' + joinedAlphanumeric + ' ' + moneyprevious);
  } else {
    if (messageText.includes('白色羊毛')) {
      money = money * 1.85;
      moneyint = parseInt(money);
      money = moneyint;
      bot.chat('&l&f恭喜 ' + joinedAlphanumeric + ' 下注&l&e' + moneyprevious + '&l&f元 獲得 &l&d' + money + ' &l&f元&l&a(含本金)');

      setTimeout(() => {
        bot.chat('/pay ' + joinedAlphanumeric + ' ' + money);
      }, 0);
    } else {
      bot.chat('&l&f很遺憾 ' + joinedAlphanumeric + ' 損失了&l&e' + moneyprevious + '&l&f元');
    }
  }
}

if (messageText.startsWith('[區域]') && (messageText.includes('黑色羊毛') || messageText.includes('白色羊毛'))) {
  console.log(moneyprevious);
  console.log(uplimit);
  console.log(downlimit);

  handleBet(messageText, money, joinedAlphanumeric, moneyprevious, uplimit, downlimit);
}



  processing = false;
}

  
  
  
  
  bot.on('kicked', console.log)
  bot.on('error', console.log)