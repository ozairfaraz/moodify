const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function uploadToImageKit({ buffer, fileName, folder = "" }) {
  const file = await client.files.upload({
    file: await toFile(Buffer.from(buffer)),
    fileName,
    folder,
  });
  return file; //after file uploads it returns the file url
}

module.exports = {
  uploadToImageKit,
};
