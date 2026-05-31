const link = require('terminal-link');
const leeks = require('leeks.js');

const {
   version,
   homepage
} = require('../package.json');

module.exports = () => {
   console.log(leeks.colours.cyan(`

   /$$$$$$  /$$      /$$ /$$   /$$ /$$$$$$  /$$$$$$  /$$     /$$ /$$$$$$ 
   /$$__  $$| $$$    /$$$| $$$ | $$|_  $$_/ /$$__  $$|  $$   /$$//$$__  $$
  | $$  \ $$| $$$$  /$$$$| $$$$| $$  | $$  | $$  \__/ \  $$ /$$/| $$  \__/
  | $$  | $$| $$ $$/$$ $$| $$ $$ $$  | $$  |  $$$$$$   \  $$$$/ |  $$$$$$ 
  | $$  | $$| $$  $$$| $$| $$  $$$$  | $$   \____  $$   \  $$/   \____  $$
  | $$  | $$| $$\  $ | $$| $$\  $$$  | $$   /$$  \ $$    | $$    /$$  \ $$
  |  $$$$$$/| $$ \/  | $$| $$ \  $$ /$$$$$$|  $$$$$$/    | $$   |  $$$$$$/
   \______/ |__/     |__/|__/  \__/|______/ \______/     |__/    \______/ 
     
`));
   console.log(leeks.colours.cyanBright(`Omnisys Tickets v${version} by Sgattix`));
   console.log(leeks.colours.cyanBright(homepage + '\n'));
};