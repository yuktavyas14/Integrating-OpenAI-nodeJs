const {OpenAI}= require('openai');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

exports.askAI = async (req,res)=>{
    try{
        const {prompt}= req.body;
        const response = await openai.chat.completions.create({
            model: 'gpt-4',
             messages: [{ role: 'user', content: prompt }],
        })
        res.json({ response: response.data.choices[0].message.content });
    }catch (e) {
        console.error('OpenAI error:', error);
        res.status(500).json({ error: 'Failed to fetch AI response' });
    }
};