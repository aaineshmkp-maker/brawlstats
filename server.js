const express = require('express');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.BS_API_KEY || 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiIsImtpZCI6IjI4YTMxOGY3LTAwMDAtYTFlYi03ZmExLTJjNzQzM2M2Y2NhNSJ9.eyJpc3MiOiJzdXBlcmNlbGwiLCJhdWQiOiJzdXBlcmNlbGw6Z2FtZWFwaSIsImp0aSI6ImIxNTIxOGQ5LTM4NjAtNDQ0NC1hOGU4LWI3N2U2NWNmNjFjMiIsImlhdCI6MTc3MzY1NTI5Niwic3ViIjoiZGV2ZWxvcGVyLzRjYWFiN2U0LTBhMGMtZWI4OC1mOTgwLWRmYzZlYTYxMjk1MSIsInNjb3BlcyI6WyJicmF3bHN0YXJzIl0sImxpbWl0cyI6W3sidGllciI6ImRldmVsb3Blci9zaWx2ZXIiLCJ0eXBlIjoidGhyb3R0bGluZyJ9LHsiY2lkcnMiOlsiMC4wLjAuMCJdLCJ0eXBlIjoiY2xpZW50In1dfQ.XBoaF4qi7hqtlpiXJAk2IcTmpgqdRpgzaCgRqsQDRpKKUicovvhXC29EAFnO6TolHFX7cPeOh1a1QKhf4mOFVA';
const BS_BASE = 'https://api.brawlstars.com/v1';

app.use(express.static(path.join(__dirname, 'public')));

// Proxy endpoint for all Brawl Stars API calls
app.get('/api/*', async (req, res) => {
  try {
    const bsPath = req.path.replace('/api', '');
    const query = req.url.includes('?') ? req.url.substring(req.url.indexOf('?')) : '';
    const url = `${BS_BASE}${bsPath}${query}`;

    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Accept': 'application/json'
      }
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch from Brawl Stars API', details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`BrawlStats server running on http://localhost:${PORT}`);
});
