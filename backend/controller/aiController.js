const {runChatChain}= require('../chain/chatChain');

exports.chat= async (req, res) => {
    try{
        const {prompts} = req.body;
        const response= await runChatChain(prompts);
        res.json({response});
    }catch (err) {
        console.error(err);
        res.status(500).json({ error: 'AI Chain error' });
    }
}