
   // Import required libraries
   const express = require('express');
   const fs = require('fs');
   const app = express();

   // Define API endpoints
   app.get('/market-state', (req, res) => {
       const marketState = fs.readFileSync('market_state.json', 'utf8');
       res.json(JSON.parse(marketState));
   });

   app.get('/account-state', (req, res) => {
       const accountState = fs.readFileSync('account_state.json', 'utf8');
       res.json(JSON.parse(accountState));
   });

   // Start the API server
   const port = 3000;
   app.listen(port, () => {
       console.log(`API server listening on port ${port}`);
   });
   