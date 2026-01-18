const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');
const port = 3000;

app.use(express.json());
app.use(express.static('public'));

// Paths
const achievementsPath = path.join(__dirname, 'data', 'achievements.json');
const linksPath = path.join(__dirname, 'data', 'links.json');

// API για διακρίσεις
app.get('/api/achievements/:category', (req, res) => {
    const category = req.params.category;
    fs.readFile(achievementsPath, 'utf8', (err, data) => {
        if (err) {
            console.error("We did not found  achievements.json");
            return res.status(500).send('File Error');
        }
        try {
            const json = JSON.parse(data);
            res.json(json[category] || []);
        } catch (parseError) {
            console.error("Error in file achievements.json:", parseError.message);
            res.status(500).send('JSON Error');
        }
    });
});

//API για συνδέσμους
app.get('/api/links/:category', (req, res) => {
    const category = req.params.category;
    fs.readFile(linksPath, 'utf8', (err, data) => {
        if (err) {
            console.error("We did not found links.json");
            return res.status(500).send('File Error');
        }
        try {
            const json = JSON.parse(data);
            res.json(json[category] || []);
        } catch (parseError) {
            console.error("Error in the file links.json:", parseError.message);
            res.status(500).send('JSON Error');
        }
    });
});

// API για προσθήκη
app.post('/api/add-achievement', (req, res) => {
    const newItem = req.body;
    const category = newItem.category;

    fs.readFile(achievementsPath, 'utf8', (err, data) => {
        if (err) return res.status(500).send('Read Error');
        
        try {
            const json = JSON.parse(data);
            if (!json[category]) json[category] = [];
            json[category].push(newItem);

            fs.writeFile(achievementsPath, JSON.stringify(json, null, 2), (err) => {
                if (err) return res.status(500).send('Write Error');
                res.json({ message: 'Saved successfully!' });
            });
        } catch (e) {
            res.status(500).send('JSON Error');
        }
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});