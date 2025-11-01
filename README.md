# Fortune Teller

A simple Node.js CLI app that demonstrates random number generation and basic Math library functions. Fortune Teller picks random fortunes from a list you provide and shows you the math behind each selection when debug mode is enabled. Perfect for learning how `Math.random()` and `Math.floor()` work together to select random items from arrays.

## How to Run

Make the script executable (optional):
```bash
chmod +x fortune.js
```

Then run it with Node.js:

### Example 1: Using a pipe-separated list
```bash
node fortune.js --list "Win big|Trust your gut|Call a friend"
```

### Example 2: Reading from a file
```bash
node fortune.js --file fortunes.txt
```

### Example 3: Multiple fortunes with debug mode
```bash
node fortune.js --file fortunes.txt --count 3 --debug
```

## Command-Line Options

- `--list "A|B|C"` - Provide fortunes as a pipe-separated string
- `--file fortunes.txt` - Read fortunes from a file (one per line)
- `--count N` - Number of fortunes to print (1-20, default is 1)
- `--debug` - Show the math behind each random selection

If both `--list` and `--file` are provided, `--list` takes priority.
