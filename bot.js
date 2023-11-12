const mineflayer = require('mineflayer')
const crypto = require('crypto')
const fs = require('fs');
const { SlashCommandBuilder } = require('@discordjs/builders');
const dayjs = require('dayjs');
const ip = require('ip');
const { Client, GatewayIntentBits, REST, Guild } = require('discord.js');
const { Routes } = require('discord-api-types/v9');
const { ChildProcess } = require('child_process');
const { channel } = require('diagnostics_channel');

const localIp = ip.address();
let betRecords = [];
try {
  const data = fs.readFileSync('betRecords.json');
  betRecords = JSON.parse(data);
} catch (err) {
  console.error(err);
}
let odds = 0;
let discordName = '';
let playerBets = {};
let flag = 1;
let temp = 0;
let channelId = '';
let money;
let moneyprevious;
let signtimegate = '';
let accessibleip ='fe80::2bc1:7113:3f51:4717'; // 驗證地址
let point = 0;
let timetonow = 0;
require('dns').lookup(require('os').hostname(), function (err, add, fam) {
  if (add !== accessibleip) {
    var encrypted = btoa(add)
    console.log("確認已經購買者請回傳此段消息(在目錄下有一個verify.txt)給作者換新檔案!:" + encrypted);
    console.log("你不被允許使用，請購買使用權限或者詢問作者DC:fxengjau，若已購買者，請詢問作者獲取新憑證檔案");
//解碼器在decrypted.js 請將encrypted改成獲取到的憑證字串
    
  
    fs.writeFile('verify.json', encrypted, (err) => {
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
odds = jsonData.odds;
function getCurrentTime() {
  return dayjs().format('YYYY-MM-DD HH:mm:ss');
}
////////////////////////////////////////////////////////////////////////////////////////////////
const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
});
let betrecordfordiscord = '';
let discordtoken = '';
fs.readFile('discordsetting.json', 'utf8', (err, data) => {
  if (err) {
    console.error('讀取檔案時發生錯誤:', err);
    return;
  }
  try {
    const jsonData = JSON.parse(data);
    discordtoken = jsonData.token;
    const clientId = jsonData.clientId;
    const GuildId = jsonData.GuildId;
    channelId = jsonData.ChannelId;
    if (discordtoken === null) {
      console.log("你還沒放入你的 Discord 機器人令牌 (token)");
    } else {
      client.login(discordtoken);


   
      client.on('ready', () => {
        client.on('messageCreate', (message) => {


          if(message.content.toLowerCase()==="Hello"){
            message.reply("asshole shut the fk up");
          }
        
        
        });
        console.log(`機器人已經上線: ${client.user.tag}!`);
        const rest = new REST({ version: '10' }).setToken(discordtoken);
      

(async () => {
  try {
    console.log('開始刷新(/)指令');

    await rest.put(Routes.applicationGuildCommands(clientId, GuildId), {
      body: commands,
    });

    console.log('成功載入(/)指令');
  } catch (error) {
    console.error(error);
  }
})();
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
    }} 
  catch (error) {
    console.error('解析 JSON 時發生錯誤:', error);
  }
  
});

const helpCommand = new SlashCommandBuilder()
  .setName('help')
  .setDescription('查看幫助列表')
  .addIntegerOption(option =>
    option.setName('page')
      .setDescription('頁數')
      .setRequired(true));
const addCommand = new SlashCommandBuilder()
  .setName('add')
  .setDescription('增加point欠款(管理員專用)')
  .addStringOption(option =>
    option.setName('name')
      .setDescription('遊戲ID')
      .setRequired(true))
  .addIntegerOption(option =>
    option.setName('point')
      .setDescription('欠款')
      .setRequired(true));

const minusCommand = new SlashCommandBuilder()
  .setName('minus')
  .setDescription('減少point欠款(管理員專用)')
  .addStringOption(option =>
    option.setName('name')
      .setDescription('遊戲ID')
      .setRequired(true))
  .addIntegerOption(option =>
    option.setName('point')
      .setDescription('欠款')
      .setRequired(true));

const setpointCommand = new SlashCommandBuilder()
  .setName('setpoint')
  .setDescription('設置point欠款(管理員專用)')
  .addStringOption(option =>
    option.setName('name')
      .setDescription('遊戲ID')
      .setRequired(true))
  .addIntegerOption(option =>
    option.setName('point')
      .setDescription('欠款')
      .setRequired(true));

const signtimegateCommand = new SlashCommandBuilder()
  .setName('signtimegate')
  .setDescription('設定每日簽到時間(管理員專用)')
  .addStringOption(option =>
    option.setName('signtimegate')
      .setDescription('時間間隔(單位:小時(可為小數點))')
      .setRequired(true));

const recordCommand = new SlashCommandBuilder()
  .setName('record')
  .setDescription('查看個人 Bot 下注紀錄')
  .addStringOption(option =>
    option.setName('mode')
      .setDescription('模式(all:查看所有人的紀錄(管理員專用))(默認為個人紀錄)')
      .setRequired(false))
  .addIntegerOption(option =>
    option.setName('timetonow')
      .setDescription('查看前幾分鐘內的下注量(默認為全部)')
      .setRequired(false));

const pointCommand = new SlashCommandBuilder()
  .setName('point')
  .setDescription('查看當前累積欠款(需要綁定帳戶)');


const shutdownCommand = new SlashCommandBuilder()
  .setName('shutdown')
  .setDescription('關閉機器人');
const signupmoney = new SlashCommandBuilder()
  .setName('signupmoney')
  .setDescription('設定每日簽到金額(管理員專用)')
  .addIntegerOption(option =>
    option.setName('signupmoney')
      .setDescription('金額')
      .setRequired(true));

const linkCommand = new SlashCommandBuilder()
  .setName('link')
  .setDescription('連結 Discord 帳戶和 Minecraft 用戶名')
  .addStringOption(option =>
    option.setName('name')
      .setDescription('Minecraft名字(注意大小寫)')
      .setRequired(true))
const unlinkCommand = new SlashCommandBuilder()
  .setName('unlink')
  .setDescription('解除連結 Discord 帳戶和 Minecraft 用戶名(管理員專用)')
  .addStringOption(option =>
    option.setName('uid')
      .setDescription('輸入想要解除綁定的Discord的uid')
      .setRequired(true))
const myuidCommand = new SlashCommandBuilder()
  .setName('myuid')
  .setDescription('查看自己的uid')
  const oddsCommand = new SlashCommandBuilder()
  .setName('odds')
  .setDescription('設定賠率[輸入小數點或整數](管理員專用)')
  .addNumberOption(option => 
    option.setName('odds')
      .setDescription('賠率')
      .setRequired(true)
  );
const addopCommand = new SlashCommandBuilder()
  .setName('addop')
  .setDescription('增加op權限(管理員專用)')
  .addStringOption(option =>
    option.setName('uid') 
      .setDescription('想要添加的DC用戶的uid')
      .setRequired(true));
const removeopCommand = new SlashCommandBuilder()
  .setName('removeop')
  .setDescription('移除op權限(管理員專用)')
  .addStringOption(option =>
    option.setName('uid')
      .setDescription('想要移除的DC用戶的uid')
      .setRequired(true));
  const downlimitCommand = new SlashCommandBuilder()
  .setName('downlimit')
  .setDescription('設定下注下限(管理員專用)')
  .addIntegerOption(option =>
    option.setName('downlimit')
      .setDescription('下限')
      .setRequired(true));
  const uplimitCommand = new SlashCommandBuilder()
  .setName('uplimit')
  .setDescription('設定下注上限(管理員專用)')
  .addIntegerOption(option =>
    option.setName('uplimit')
      .setDescription('上限')
      .setRequired(true));
  const checkinfoCommand = new SlashCommandBuilder()
  .setName('checkinfo')
  .setDescription('查看當前機器人設定值');
  const setannounceCommand = new SlashCommandBuilder()
  .setName('setannounce')
  .setDescription('設定廣播內容(管理員專用)')
  .addStringOption(option =>
    option.setName('announce')
      .setDescription('內容')
      .setRequired(true));
  const uidtagCommand = new SlashCommandBuilder()
  .setName('uidtag')
  .setDescription('查看標註者的uid')
  .addStringOption(option =>
    option.setName('uidtagged')
      .setDescription('標註者')
      .setRequired(true));

const commands = [
  helpCommand,
  addCommand,
  minusCommand,
  setpointCommand,
  recordCommand,
  pointCommand,
  shutdownCommand,
  linkCommand,
  unlinkCommand,
  myuidCommand,
  oddsCommand,
  signtimegateCommand,
  signupmoney,
  addopCommand,
  removeopCommand,
  downlimitCommand,
  uplimitCommand,
  checkinfoCommand,
  setannounceCommand,
  uidtagCommand
];
module.exports = [
  helpCommand,
  addCommand,
  minusCommand,
  setpointCommand,
  recordCommand,
  pointCommand,
  shutdownCommand,
  linkCommand,
  unlinkCommand,
  myuidCommand,
  oddsCommand,
  signtimegateCommand,
  signupmoney,
  addopCommand,
  removeopCommand,
  downlimitCommand,
  uplimitCommand,
  checkinfoCommand,
  setannounceCommand,
  uidtagCommand
];





client.on('interactionCreate', async (interaction) => {
  if (!interaction.isCommand()) return;

  /////變數區
  const { commandName,options } = interaction;
  let reply = '';
  let time_a = '';
  let time_b = '';
  const now = new Date();
  const currentDatetime = now.toLocaleString();

  /////
  /////指令區

  if (commandName === 'help') {
    let page = interaction.options.getInteger('page');
    if (page===1) {
    await interaction.reply('```----------第 1 頁----------\n/help 查看幫助列表\n/record 查看每個人的下注總紀錄\n/point 查看當前累積欠款(需要綁定帳戶)\n/shutdown 關閉機器人\n------第二頁請輸入/help 2-----\n```');
  }
  else if (page===2){
    await interaction.reply('```----------第 2 頁----------\n/add 增加欠款(管理員專用)\n/minus 減少欠款(管理員專用)\n/setpoint 設置欠款(管理員專用)\n/link 連結 Discord 帳戶和 Minecraft 用戶名\n/unlink 解除連結 Discord 帳戶和 Minecraft 用戶名(管理員專用)\n/myuid 查看自己的uid\n------第三頁請輸入/help 3-----\n```');
  }
  else if (page===3){
    await interaction.reply('```----------第 3 頁----------\n/odds 設定賠率(管理員專用)\n/signtimegate 設定每日簽到時間(管理員專用)\n/signupmoney 設定每日簽到金額(管理員專用)\n/setannounce 設定廣播內容(管理員專用)\n------第四頁請輸入/help 4-----\n```');
  }
  else if (page===4){
    await interaction.reply('```----------第 4 頁----------\n/addop 增加op權限(管理員專用)\n/removeop 移除op權限(管理員專用)\n/downlimit 設定下注下限(管理員專用)\n/uplimit 設定下注上限(管理員專用)\n/checkinfo 查看當前機器人設定值\n------第五頁請輸入/help 5-----\n```');
  }
  else if (page===5){
    await interaction.reply('```----------第 5 頁----------\n/uidtag 查看標註者的uid\n```');
  }
  else {
    page = 1;  // 預設頁數
  }
}
  else if (commandName === 'uidtag') {
    let uidtagged = interaction.options.getString('uidtagged');
    if (uidtagged.startsWith('<')) {
      uidtagged = uidtagged.slice(2,-1);
  }
    await interaction.reply('```標註者的uid為:'+uidtagged+'```');

  }
  else if (commandName === 'setannounce') {
    let fs = require('fs');
    const uid = interaction.user.id;
    const ownersFilePath = 'owners.json';
    let owners = [];
    if (fs.existsSync(ownersFilePath)) {
      const ownersFileContent = fs.readFileSync(ownersFilePath, 'utf8');
      if (ownersFileContent) {
        owners = JSON.parse(ownersFileContent);
      }
    }
    if (owners.includes(uid)) {
      let announce = interaction.options.getString('announce');
      let fs = require('fs');
      const filePath = 'announcement.json';
      let data = {};
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        if (fileContent) {
          data = JSON.parse(fileContent);
        }
      }
      data.ancontent = announce;
      fs.writeFileSync(filePath, JSON.stringify(data));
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
      let response = "```成功設定廣播內容為 "+announce+"```";
      await interaction.reply(response);
    } else {
      let response = '```你沒有權限```';
      await interaction.reply(response);
    }
  }
  else if (commandName === 'checkinfo') {
    let fs = require('fs');
    const filePath = 'mainsetting.json';
    let data = {};
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf8');
      if (fileContent) {
        data = JSON.parse(fileContent);
      }
    }
    data.uplimit = uplimit;
    data.downlimit = downlimit;
    data.odds = odds;
    data.signtimegate = signtimegate;
    data.signmoney = signmoney;
    let response = "```當前設定值\n(部分設定需要重啟才能正常顯示):\n上限:"+data.uplimit+"元\n下限:"+data.downlimit+"元\n賠率(建議確定廢土規則再變更):"+data.odds+"\n每次簽到間隔時間(小時):"+data.signtimegate+"HR/簽到一次\n每次簽到金額:"+data.signmoney+"元\n廣播內容:"+ancontentValue+"```";
    await interaction.reply(response);
  }
  else if (commandName === 'uplimit') {
    let fs = require('fs');
    const uid = interaction.user.id;
    const ownersFilePath = 'owners.json';
    let owners = [];
    if (fs.existsSync(ownersFilePath)) {
      const ownersFileContent = fs.readFileSync(ownersFilePath, 'utf8');
      if (ownersFileContent) {
        owners = JSON.parse(ownersFileContent);
      }
    }
    if (owners.includes(uid)) {
      uplimit = interaction.options.getInteger('uplimit');
      let fs = require('fs');
      const filePath = 'mainsetting.json';
      let data = {};
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        if (fileContent) {
          data = JSON.parse(fileContent);
        }
      }
      data.uplimit = uplimit;
      data.downlimit = downlimit;
      if (uplimit < downlimit) {
        let response = '```上限不能小於下限```';
        await interaction.reply(response);
        return;
      }
      else{
      fs.writeFileSync(filePath, JSON.stringify(data));
      let response = "```成功設定下注上限為"+uplimit+"元```";
      await interaction.reply(response);
      }
    }
     else {
      let response = '```你沒有權限```';
      await interaction.reply(response);
    }
  }
  else if (commandName === 'downlimit') {
    let fs = require('fs');
    const uid = interaction.user.id;
    const ownersFilePath = 'owners.json';
    let owners = [];
    if (fs.existsSync(ownersFilePath)) {
      const ownersFileContent = fs.readFileSync(ownersFilePath, 'utf8');
      if (ownersFileContent) {
        owners = JSON.parse(ownersFileContent);
      }
    }
    if (owners.includes(uid)) {
      downlimit = interaction.options.getInteger('downlimit');
      let fs = require('fs');
      const filePath = 'mainsetting.json';
      let data = {};
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        if (fileContent) {
          data = JSON.parse(fileContent);
        }
      }
      data.downlimit = downlimit;
      data.uplimit = uplimit;
      if (uplimit < downlimit) {
        let response = '```下限不能大於上限```';
        await interaction.reply(response);
        return;
      }
      else{
      fs.writeFileSync(filePath, JSON.stringify(data));
      let response = "```成功設定下注下限為"+downlimit+"元```";
      await interaction.reply(response);
      }
    }
     else {
      let response = '```你沒有權限```';
      await interaction.reply(response);
    }
  }
  else if (commandName === 'addop') {
    let fs = require('fs');
    const uid = interaction.user.id;
    if (uid.startsWith('@')) {
      uid = uid.slice(1);
  }
    const ownersFilePath = 'owners.json';
    let owners = [];
    if (fs.existsSync(ownersFilePath)) {
      const ownersFileContent = fs.readFileSync(ownersFilePath, 'utf8');
      if (ownersFileContent) {
        owners = JSON.parse(ownersFileContent);
      }
    }
    if (owners.includes(uid)) {
      let uid = interaction.options.getString('uid');
      if (owners.includes(uid)) {
        let response = '```用戶已經是管理員了```';
        await interaction.reply(response);
      } else {
        owners.push(uid);
        fs.writeFileSync(ownersFilePath, JSON.stringify(owners));
        let response = '```成功添加管理員權限```';
        await interaction.reply(response);
      }
    } else {
      let response = '```你沒有權限```';
      await interaction.reply(response);
    }
  }

  else if (commandName === 'removeop') {
    let fs = require('fs');
    const uid = interaction.user.id;
    if (uid.startsWith('@')) {
      uid = uid.slice(1);
  }
    const ownersFilePath = 'owners.json';
    let owners = [];
    if (fs.existsSync(ownersFilePath)) {
      const ownersFileContent = fs.readFileSync(ownersFilePath, 'utf8');
      if (ownersFileContent) {
        owners = JSON.parse(ownersFileContent);
      }
    }
    if (owners.includes(uid)) {
      let uid = interaction.options.getString('uid');
      if (owners.includes(uid)) {
        owners.splice(owners.indexOf(uid), 1);
        fs.writeFileSync(ownersFilePath, JSON.stringify(owners));
        let response = '```成功移除管理員權限```';
        await interaction.reply(response);
      } else {
        let response = '```用戶目前不是管理員```';
        await interaction.reply(response);
      }
    } 
    else {
      let response = '```你沒有權限```';
      await interaction.reply(response);
    }
  }
  else if (commandName === 'signupmoney') {
    const fs = require('fs');
    const filePath = 'mainsetting.json';
    let data = {};
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf8');
      if (fileContent) {
        data = JSON.parse(fileContent);
      }
    }
    const signupmoney = interaction.options.getInteger('signupmoney');
    const uid = interaction.user.id;
    const ownersFilePath = 'owners.json';
    let owners = [];
    if (fs.existsSync(ownersFilePath)) {
      const ownersFileContent = fs.readFileSync(ownersFilePath, 'utf8');
      if (ownersFileContent) {
        owners = JSON.parse(ownersFileContent);
      }
    }
    if (owners.includes(uid)) {
      data.signmoney = signupmoney;
      fs.writeFileSync(filePath, JSON.stringify(data));
      let response = "```成功設定每日簽到金額為 "+signupmoney+"元```";
      await interaction.reply(response);
    } else {
      let response = '```你沒有權限```';
      await interaction.reply(response);
    }
  }
  else if (commandName === 'signtimegate') {
    const fs = require('fs');
    const filePath = 'mainsetting.json';
    let data = {};
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf8');
      if (fileContent) {
        data = JSON.parse(fileContent);
      }
    }
    const signtimegate = interaction.options.getString('signtimegate');
    const uid = interaction.user.id;
    const ownersFilePath = 'owners.json';
    let owners = [];
    if (fs.existsSync(ownersFilePath)) {
      const ownersFileContent = fs.readFileSync(ownersFilePath, 'utf8');
      if (ownersFileContent) {
        owners = JSON.parse(ownersFileContent);
      }
    }
    if (owners.includes(uid)) {
      data.signtimegate = signtimegate;
      fs.writeFileSync(filePath, JSON.stringify(data));
      let response = "```成功設定每日簽到時間為 每"+signtimegate+"小時一次```";
      await interaction.reply(response);
    } else {
      let response = '```你沒有權限```';
      await interaction.reply(response);
    }
  }
  else if(commandName === 'myuid'){
    await interaction.reply('```'+interaction.user.id+'```');
  }
  else if (commandName === 'odds') {
    let fs = require('fs');
    const uid = interaction.user.id;
    const ownersFilePath = 'owners.json';
    let owners = [];
    if (fs.existsSync(ownersFilePath)) {
      const ownersFileContent = fs.readFileSync(ownersFilePath, 'utf8');
      if (ownersFileContent) {
        owners = JSON.parse(ownersFileContent);
      }
    }
    if (owners.includes(uid)) {
      odds = interaction.options.getNumber('odds');
      let fs = require('fs');
      const filePath = 'mainsetting.json';
      let data = {};
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        if (fileContent) {
          data = JSON.parse(fileContent);
        }
      }
      data.odds = odds;
      fs.writeFileSync(filePath, JSON.stringify(data));
      let response = `成功設定賠率為 ${odds}`;
      await interaction.reply(response);
    } else {
      let response = '你沒有權限';
      await interaction.reply(response);
    }
  }
  else if (commandName === 'add') {
    const fs = require('fs');
    const filePath = 'point.json';
    let data = {};
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf8');
      if (fileContent) {
        data = JSON.parse(fileContent);
      }
    }
    const name = interaction.options.getString('name');
    const point = interaction.options.getInteger('point');
    const uid = interaction.user.id;
    if (name.startsWith('@')) {
      name = name.slice(1);
  }
    const ownersFilePath = 'owners.json';
    let owners = [];
    if (fs.existsSync(ownersFilePath)) {
      const ownersFileContent = fs.readFileSync(ownersFilePath, 'utf8');
      if (ownersFileContent) {
        owners = JSON.parse(ownersFileContent);
      }
    }
    if (owners.includes(uid)) {
      if (data[name]) {
        data[name] += point;
      } else {
        data[name] = point;
      }
      fs.writeFileSync(filePath, JSON.stringify(data));
      let response = `${name}被增加欠款的值為${point}元`;
      await interaction.reply(response);
    } else {
      let response = '你沒有權限';
      await interaction.reply(response);
    }
  }
    else if (commandName === 'minus') {
      const fs = require('fs');
      const filePath = 'point.json';
      let data = {};
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        if (fileContent) {
          data = JSON.parse(fileContent);
        }
      }
      const name = interaction.options.getString('name');
      const point = interaction.options.getInteger('point');
      const uid = interaction.user.id;
      if (name.startsWith('@')) {
        name = name.slice(1);
    }
      const ownersFilePath = 'owners.json';
      let owners = [];
      if (fs.existsSync(ownersFilePath)) {
        const ownersFileContent = fs.readFileSync(ownersFilePath, 'utf8');
        if (ownersFileContent) {
          owners = JSON.parse(ownersFileContent);
        }
      }
      if (owners.includes(uid)) {
        if (data[name]) {
          data[name] -= point;
        } else {
          data[name] = point;
        }
        fs.writeFileSync(filePath, JSON.stringify(data));
        let response = `${name}被減少欠款的值為${point}元`;
        await interaction.reply(response);
      } else {
        let response = '你沒有權限';
        await interaction.reply(response);
      }
    }
    else if (commandName === 'setpoint') {
  const fs = require('fs');
  const filePath = 'point.json';
  let data = {};
  if (fs.existsSync(filePath)) {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    if (fileContent) {
      data = JSON.parse(fileContent);
    }
  }
  const name = interaction.options.getString('name');
  if (name.startsWith('@')) {
    name = name.slice(1);
}
  const point = interaction.options.getInteger('point');
  const uid = interaction.user.id;
  const ownersFilePath = 'owners.json';
  let owners = [];
  if (fs.existsSync(ownersFilePath)) {
    const ownersFileContent = fs.readFileSync(ownersFilePath, 'utf8');
    if (ownersFileContent) {
      owners = JSON.parse(ownersFileContent);
    }
  }
  if (owners.includes(uid)) {
    if (data[name]) {
      data[name] = point;
    } else {
      data[name] = point;
    }
    fs.writeFileSync(filePath, JSON.stringify(data));
    let response = `${name}被設定欠款的值為${point}元`;
    await interaction.reply(response);
  } else {
    let response = '你沒有權限';
    await interaction.reply(response);
  }
}
  else if (commandName === 'point') {
    const fs = require('fs');
    const dcLinkFilePath = 'dclink.json';
    const pointFilePath = 'point.json';
    let dcLinkData = [];
    let pointData = {};
    if (fs.existsSync(dcLinkFilePath)) {
      const fileContent = fs.readFileSync(dcLinkFilePath, 'utf8');
      if (fileContent) {
        dcLinkData = JSON.parse(fileContent);
      }
    }
    const uid = interaction.user.id;
    let name = '';
    for (const item of dcLinkData) {
      if (item.uid === uid) {
        name = item.name;
        break;
      }
    }
    if (fs.existsSync(pointFilePath)) {
      const fileContent = fs.readFileSync(pointFilePath, 'utf8');
      if (fileContent) {
        pointData = JSON.parse(fileContent);
      }
    }
    point = pointData[name] || 0;
    const reply = "```您當前所擁有的欠款:```" + "```" + point + "```";
    await interaction.reply(reply);
  }
  else if (commandName === 'link') {
    const fs = require('fs');
    const filePath = 'dclink.json';
    let data = [];
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf8');
      if (fileContent) {
        data = JSON.parse(fileContent);
      }
    }
    const uid = interaction.user.id;
    const name = interaction.options.getString('name');
    let temp = '';
    const newData = { uid, name };
    let isExist = false;
    for (const item of data) {
      if (item.uid === uid) {
        isExist = true;
        temp = item.name;
        break;
      }
      if (item.name === name) {
        isExist = true;
        break;
      }
    }
    if (isExist) {
      let response = '```你已經綁定過了，請先解除綁定，當前綁定的MinecraftID是：'+temp+'```';
      await interaction.reply(response);
    } 
    else {
      if (!name) {
        await interaction.reply('請輸入你的名字：');
        const filter = (m) => m.author.id === interaction.user.id && m.content.length > 0;
        const collector = interaction.channel.createMessageCollector(filter, { time: 15000 });
        collector.on('collect', (m) => {
          collector.stop();
          newData.name = m.content;
          for (const item of data) {
            if (item.name === name) {
              isExist = true;
              break;
            }
          }
          if (isExist) {
            let response = '該名字已經被其他使用者綁定了';
            interaction.followUp(response);
          } 
          else {
            data.push(newData);
            fs.writeFileSync(filePath, JSON.stringify(data));
            let response = '綁定成功';
            interaction.followUp(response);
            fs.readFile('point.json', 'utf8', (err, data) => {
              if (err) {
                console.error('讀取檔案時發生錯誤:', err);
                return;
              }
              try {
                const jsonData = JSON.parse(data);
                jsonData[name] = 0;
                fs.writeFile('point.json', JSON.stringify(jsonData), (err) => {
                  if (err) {
                    console.error('寫入檔案時發生錯誤:', err);
                    return;
                  }
                });
              } catch (error) {
                console.error('解析 JSON 時發生錯誤:', error);
              }
            });
          }
        });
      } 
      
      else {
        for (const item of data) {
          if (item.name === name) {
            isExist = true;
            break;
          }
        }
        if (isExist) {
          let response = '該名字已經被其他使用者綁定了';
          await interaction.reply(response);
        } else {
          data.push(newData);
          fs.writeFileSync(filePath, JSON.stringify(data));
          let response = '綁定成功';
          await interaction.reply(response);
          fs.readFile('point.json', 'utf8', (err, data) => {
            if (err) {
              console.error('讀取檔案時發生錯誤:', err);
              return;
            }
            try {
              const jsonData = JSON.parse(data);
              jsonData[name] = 0;
              fs.writeFile('point.json', JSON.stringify(jsonData), (err) => {
                if (err) {
                  console.error('寫入檔案時發生錯誤:', err);
                  return;
                }
              });
            } catch (error) {
              console.error('解析 JSON 時發生錯誤:', error);
            }
          });
        }
      }
    }
  }
  else if (commandName === 'unlink') {
    const fs = require('fs');
    const filePath = 'dclink.json';
    let data = [];
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf8');
      if (fileContent) {
        data = JSON.parse(fileContent);
      }
    }
    const uid = interaction.options.getString('uid')
    let isExist = false;
    let name = '';
    const ownersFilePath = 'owners.json';
    let owners = [];
    if (fs.existsSync(ownersFilePath)) {
      const ownersFileContent = fs.readFileSync(ownersFilePath, 'utf8');
      if (ownersFileContent) {
        owners = JSON.parse(ownersFileContent);
      }
    }
    if (owners.includes(interaction.user.id)) {
      for (let i = 0; i < data.length; i++) {
        if (data[i].uid === uid) {
          name = data[i].name;
          data.splice(i, 1);
          isExist = true;
          break;
        }
      }
      if (isExist) {
        fs.writeFileSync(filePath, JSON.stringify(data));
        let response = '```解除綁定成功，將無法重新找回原有資料，若要重新綁定，請使用 /link 指令```';
        await interaction.reply(response);
        fs.readFile('point.json', 'utf8', (err, data) => {
          if (err) {
            console.error('讀取檔案時發生錯誤:', err);
            return;
          }
          try {
            const jsonData = JSON.parse(data);
            delete jsonData[name];
            fs.writeFile('point.json', JSON.stringify(jsonData), (err) => {
              if (err) {
                console.error('寫入檔案時發生錯誤:', err);
                return;
              }
            });
          } catch (error) {
            console.error('解析 JSON 時發生錯誤:', error);
          }
        });
      } else {
        let response = '你還沒有綁定過';
        await interaction.reply(response);
      }
    } else {
      await interaction.reply('```你沒有權限，請聯繫管理員解除綁定```');
    }
  }
  else if (commandName === 'record') {
      let fs = require('fs');
      const uid = interaction.user.id;
      const ownersFilePath = 'owners.json';
      let owners = [];
      if (fs.existsSync(ownersFilePath)) {
        const ownersFileContent = fs.readFileSync(ownersFilePath, 'utf8');
        if (ownersFileContent) {
          owners = JSON.parse(ownersFileContent);
        }
      }
      if (interaction.options.getString('mode') === 'all') {
      if (owners.includes(uid)) {
        let response = '';
        if (betRecords.length === 0) {
          response = '```目前沒有下注紀錄```';
          await interaction.reply(response);
          return;
        }
        betRecords = JSON.parse(fs.readFileSync('betRecords.json'));
        const playerBets = {};
        for (const record of betRecords) {
        const player = record.player;
        const betAmount = record.betAmount;
        if (!playerBets[player]) {
          playerBets[player] = 0;
        }
        playerBets[player] += betAmount;
      }
      for (const player in playerBets) {
        response += `${player}: ${playerBets[player]}元\n`;
      }
      reply = '```' + response + '```';
      await interaction.reply(reply);
      } 
      else {
        let response = '你沒有權限';
        await interaction.reply(response);
      }
      }
      else if (interaction.options.getString('mode') === null) {
        let response = '';
        if (betRecords.length === 0) {
          response = '```目前沒有下注紀錄```';
          await interaction.reply(response);
          return;
        }
        betRecords = JSON.parse(fs.readFileSync('betRecords.json'));
        const playerBets = {};
        const dcLinkFilePath = 'dclink.json';
        let dcLinkData = [];
        if (fs.existsSync(dcLinkFilePath)) {
          const fileContent = fs.readFileSync(dcLinkFilePath, 'utf8');
          if (fileContent) {
            dcLinkData = JSON.parse(fileContent);
          }
        }
        const uid = interaction.user.id;
        let name = '';
        for (const item of dcLinkData) {
          if (item.uid === uid) {
            name = item.name;
            break;
          }
        }
        
        for (const record of betRecords) {
        const player = record.player;
        const betAmount = record.betAmount;
        if (!playerBets[player]) {
          playerBets[player] = 0;
        }
        playerBets[player] += betAmount;
      }
      for (const player in playerBets) {
        if (player === name){
        response += `${player}: ${playerBets[player]}元\n`;
        }
      }
      reply = '```' + response + '```';
      await interaction.reply(reply);
    }
  
  
}
  
  else if (commandName === 'shutdown') {
    reply = '```即將關閉機器人(需手動打開)```';
    await interaction.reply(reply);
    process.exit()
  }

});
/////////////////////////////////////////////////////////////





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
  
  

  if (messageText.startsWith('[領地]') && messageText.includes('領取欠款')) {
    let firstDash = messageText.indexOf('-');
    let secondDash = messageText.indexOf('-', firstDash + 1);
    if (firstDash !== -1 && secondDash !== -1) {
      let withdrawName = messageText.substring(firstDash + 1, secondDash);

      fs.readFile('point.json', 'utf8', (err, data) => {
        if (err) {
          console.error('讀取檔案時發生錯誤:', err);
          return;
        }
        try {
          const jsonData = JSON.parse(data);
          const point = jsonData[withdrawName];
          if (point === undefined) {
            bot.chat('您尚未綁定任何 Discord帳戶，請在機器人所在的DC群組中使用 /link 指令綁定帳戶');
            return;
          }
          if (point === 0) {
            bot.chat('您沒有任何欠款可以領取');
          } else {
            bot.chat('/pay ' + withdrawName + ' ' + point);
            bot.chat('/msg '+withdrawName+' 成功領取' + point + '元');
           }
          jsonData[withdrawName] = 0;
          fs.writeFile('point.json', JSON.stringify(jsonData), (err) => {
            if (err) {
              console.error('寫入檔案時發生錯誤:', err);
              return;
            }
          });
        } catch (error) {
          console.error('解析 JSON 時發生錯誤:', error);
        }
      });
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

let betresult = '';

function handleBet(messageText, money, joinedAlphanumeric, moneyprevious, uplimit, downlimit) {
  moneyprevious = parseInt(moneyprevious);

  if (moneyprevious === 0) {
    bot.chat('請下注慢些，抱歉!');
    bot.chat('/pay ' + joinedAlphanumeric + ' ' + money);
  } else if (moneyprevious > uplimit) {
    bot.chat('你不能下注超過' + uplimit + '元');
    bot.chat('/pay ' + joinedAlphanumeric + ' ' + moneyprevious);
  } else if (moneyprevious < downlimit) {
    bot.chat('你不能下注低於' + downlimit + '元');
    bot.chat('/pay ' + joinedAlphanumeric + ' ' + moneyprevious);
  } else {

    if (messageText.includes('白色羊毛')) {

      betresult = '您贏了';
      money = money * odds;
      moneyint = parseInt(money);
      money = moneyint;
      bot.chat('&l&f恭喜 ' + joinedAlphanumeric + ' 下注&l&e' + moneyprevious + '&l&f元 獲得 &l&d' + money + ' &l&f元&l&a(含本金)');

      setTimeout(() => {
        bot.chat('/pay ' + joinedAlphanumeric + ' ' + money);
      }, 0);
      flag = 1;
    } else {
      betresult = '您輸了';
      bot.chat('&l&f很遺憾 ' + joinedAlphanumeric + ' 損失了&l&e' + moneyprevious + '&l&f元');
      flag = 0;
    }
    const channel = client.channels.cache.get(channelId);
    const now = new Date();
    const record = {
      timestamp: now.toLocaleString(),
      player: alphanumericMatch,
      betAmount: moneyprevious,
      result: betresult,
      payout: temp*odds
    };
    const playerRecordIndex = betRecords.findIndex(r => r.player === alphanumericMatch);
    if (playerRecordIndex !== -1) {
      moneyprevious += betRecords[playerRecordIndex].betAmount;
      betRecords[playerRecordIndex].betAmount = moneyprevious;
    } else {
      betRecords.push(record);
    }
  
    if (!playerBets[joinedAlphanumeric]) {
      playerBets[joinedAlphanumeric] = 0;
    }
    playerBets[joinedAlphanumeric] += moneyprevious;
  
    fs.writeFileSync('betRecords.json', JSON.stringify(betRecords));
    if (flag === 1) {
      temp = moneyprevious;
    }
    if (flag === 0) {
      temp = 0;
    }
    temp *=odds



  try {
  const data = fs.readFileSync('betRecords.json');
  betRecords = JSON.parse(data);
} catch (err) {
  console.error(err);
}

    temp = parseInt(temp);
    const message = `\`\`\`${now.toLocaleString()} ${joinedAlphanumeric} 下注 ${moneyprevious} 元 結果:${betresult}，您總共獲得 ${temp} 元\`\`\``;
    channel.send(message);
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