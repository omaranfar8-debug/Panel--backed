const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const PANEL_KEY = process.env.PANEL_KEY || 'certz12474';

let data = {
    clients: [],
    commands: []
};

function checkKey(req, res, next) {
    const key = req.headers['x-panel-key'];
    if (key !== PANEL_KEY) {
        return res.status(401).json({ error: 'Invalid panel key' });
    }
    next();
}

app.get('/api/public/panel', checkKey, (req, res) => {
    res.json(data);
});

app.post('/api/public/panel', checkKey, (req, res) => {
    const command = req.body;
    console.log('📨 Command:', command);
    data.commands.push(command);
    if (data.commands.length > 100) {
        data.commands = data.commands.slice(-100);
    }
    res.json({ status: 'ok', command: command });
});

app.get('/api/test/add-client', (req, res) => {
    const client = {
        user_id: Math.floor(Math.random() * 1000000),
        username: 'test_' + Date.now(),
        display_name: 'Test User',
        executor: 'Synapse X',
        game_name: 'Test Game',
        last_seen: new Date().toISOString(),
        brainrots: ['test']
    };
    data.clients.push(client);
    res.json({ success: true, client: client });
});

app.listen(PORT, () => {
    console.log(`🚀 Panel backend running on port ${PORT}`);
    console.log(`🔑 Panel Key: ${PANEL_KEY}`);
});
