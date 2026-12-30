// Scores the six game messages with the page's own scoring code.
process.argv[3] = __dirname + '/game_cases.json';
require('./score.js');
