const fs = require('fs');
const path = require('path');
const axios = require('axios');
const getCountryISO2 = require('country-iso-3-to-2');
const WomatyDBCountries = require('../WomatyDB-countries');

const countries = WomatyDBCountries;

// eslint-disable-next-line no-undef
const downloadFolder = path.join(__dirname, '../public/flags');

if (!fs.existsSync(downloadFolder)) {
  fs.mkdirSync(downloadFolder, { recursive: true });
}

async function downloadFlags() {
  for (const country of countries) {
    try {
      const iso2 = getCountryISO2(country.iso3);

      if (!iso2) {
        console.warn(`No ISO2 for ${country.iso3}`);
        continue;
      }

      const url = `https://flagcdn.com/w320/${iso2.toLowerCase()}.png`;
      const filePath = path.join(downloadFolder, `${country.iso3}.png`);

      const response = await axios({
        method: 'GET',
        url,
        responseType: 'stream',
      });

      await new Promise((resolve, reject) => {
        const stream = fs.createWriteStream(filePath);
        response.data.pipe(stream);
        stream.on('finish', resolve);
        stream.on('error', reject);
      });

      console.log(`Downloaded: ${country.iso3}.png`);
    } catch (err) {
      console.error(`Failed: ${country.iso3}`, err.message);
    }
  }
}

downloadFlags();


