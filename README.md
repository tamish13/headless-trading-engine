
   # Headless Trading Engine

   ## Architecture

   The Headless Trading Engine consists of the following components:

   * Clock: Vercel Cron job that runs every minute
   * Data: Forex data fetched from API or generated authoritative ticks
   * Engine: Strategy logic that runs against the market state
   * State: Market state and account state stored in JSON files

   ## API Endpoints

   * `/market-state`: Returns the current market state
   * `/account-state`: Returns the current account state

   ## Frontend

   The frontend is a simple HTML page that displays the market state and account state.

   ## Dependencies

   * `axios`: For fetching forex data from API
   * `express`: For creating the API server
   * `fs`: For reading and writing JSON files
   