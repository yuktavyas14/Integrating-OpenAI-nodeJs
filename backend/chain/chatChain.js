const {chatOpenAI} =require('langchain/chat_models/openai');
const { PromptTemplate } = require('langchain/prompts');
const { LLMChain } = require('langchain/chains');


const chat= new chatOpenAI({
    temperature:0.7,
    modelName:'gpt-4',
    openAIApiKey:process.env.OPENAI_API_KEY,
})

const prompt= PromptTemplate.fromTemplate(
    'You are a helpful assistant. Answer the following:\n{input}'
);

const chain= new LLMChain({ llm: chat, prompt});

exports.runChatChain=async (inputText)=>
{
    const res = await chain.call({ input: inputText });
    return res.text;
}