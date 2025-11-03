const {GoogleGenAI} =  require("@google/genai");

const ai = new  GoogleGenAI(
  "AIzaSyDZZAvcUIN_wQTJtq4b7x8YC3thOwXusz0"
);

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Explain how AI works in a few words",
  });
  console.log(response.text);
}
main();

async function generateCaption(base64ImageFile){
   const contents = [
  {
    inlineData: {
      mimeType: "image/jpeg",
      data: base64ImageFile,
    },
  },
  { text: "Caption this image." },
];

const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: contents,
  config:{
    systemInstruction:`You are an expert in generating caption for image.
    You are generate single caption for the image.
    you do not generate multiple captions
    your caption should be short and concise
    you use should hastags and emojis in the caption`
  }
});

return response.text
}

module.exports = generateCaption;