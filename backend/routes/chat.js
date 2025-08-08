const express = require('express');
const router = express.Router();
const {OpenAI}= require('openai');
const {askAI} = require("../controller/openaiController");

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });


router.post('/', askAI)
// router.post('/', async (req, res) => {
//     try{
//         const {prompt}= req.body
//         const chatCompletion = await openai.chat.completions.create({
//             model: 'gpt-4',
//             messages: [{ role: 'user', content: prompt }],
//         })
//         res.json({reply: chatCompletion.choices[0].message.content })
//
//     }
//     catch (e) {
//         console.error(err);
//         res.status(500).json({ error: 'Something went wrong' });
//     }
// })
module.exports = router;