#!/usr/bin/env node

const fs = require('fs');

/**
 * Parse command-line arguments into an object
 */
function parseArgs(args) {
  const parsed = {
    list: null,
    file: null,
    count: 1,
    debug: false
  };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--list' && i + 1 < args.length) {
      parsed.list = args[i + 1];
      i++;
    } else if (args[i] === '--file' && i + 1 < args.length) {
      parsed.file = args[i + 1];
      i++;
    } else if (args[i] === '--count' && i + 1 < args.length) {
      parsed.count = args[i + 1];
      i++;
    } else if (args[i] === '--debug') {
      parsed.debug = true;
    }
  }

  return parsed;
}

/**
 * Read fortunes from either --list or --file
 * Returns an array of fortune strings
 */
function readFortunes(options) {
  // --list takes priority over --file
  if (options.list) {
    return options.list.split('|');
  }

  if (options.file) {
    try {
      const content = fs.readFileSync(options.file, 'utf8');
      return content.split('\n');
    } catch (error) {
      console.error(`Error: Cannot read file '${options.file}'`);
      console.error(error.message);
      process.exit(1);
    }
  }

  return [];
}

/**
 * Clean fortunes by trimming whitespace and removing blank entries
 */
function cleanFortunes(fortunes) {
  return fortunes
    .map(f => f.trim())
    .filter(f => f.length > 0);
}

/**
 * Pick one random fortune from the list using Math.random() and Math.floor()
 * Returns an object with the fortune and debug info
 */
function pickRandomFortune(fortunes) {
  // Math.random() returns a decimal from 0 (inclusive) to 1 (exclusive)
  const randomDecimal = Math.random();
  
  const listLength = fortunes.length;
  
  // Math.floor rounds down to get a valid index (0 to listLength-1)
  const index = Math.floor(randomDecimal * listLength);
  
  return {
    fortune: fortunes[index],
    randomDecimal: randomDecimal,
    listLength: listLength,
    index: index
  };
}

/**
 * Main program
 */
function main() {
  const args = process.argv.slice(2);
  const options = parseArgs(args);

  // Validate count
  const count = parseInt(options.count, 10);
  if (isNaN(count) || count < 1 || count > 20) {
    console.error('Error: --count must be a number between 1 and 20');
    process.exit(1);
  }

  // Read and clean fortunes
  const rawFortunes = readFortunes(options);
  const fortunes = cleanFortunes(rawFortunes);

  // Check if we have any valid fortunes
  if (fortunes.length === 0) {
    console.error('Error: No valid fortunes found.');
    console.error('Please provide fortunes using --list or --file');
    process.exit(1);
  }

  // Generate and print fortunes
  for (let i = 0; i < count; i++) {
    const result = pickRandomFortune(fortunes);
    console.log(`Your fortune: ${result.fortune}`);
    
    if (options.debug) {
      console.log(`(debug: r=${result.randomDecimal.toFixed(2)}, len=${result.listLength}, index=floor(${result.randomDecimal.toFixed(2)}*${result.listLength})=${result.index})`);
    }
  }
}

main();

