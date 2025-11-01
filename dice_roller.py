import random
import sys

def roll_die(sides=6):
    """
    Roll a die with the specified number of sides.
    
    Args:
        sides: Number of sides on the die (default: 6)
    
    Returns:
        A string with the result, or None if invalid input
    """
    # Validate input
    if sides < 2:
        return "Please enter a number of 2 or more in order to perform a roll."
    
    # Generate random number using multiply, round-down (floor), and offset of one
    random_decimal = random.random()  # Returns a float between 0.0 and 1.0
    result = int(random_decimal * sides) + 1  # Multiply, floor (int does round-down), add 1
    
    return f"You rolled a d{sides}: {result}"

def main():
    # Get number of sides from command line argument, default to 6
    if len(sys.argv) > 1:
        try:
            # Convert to float first to handle decimals, then round
            # round() rounds to nearest integer: >= 0.5 rounds up, < 0.5 rounds down
            sides = round(float(sys.argv[1]))
        except ValueError:
            print("Invalid input. Please provide a number for the number of sides.")
            sys.exit(1)
    else:
        sides = 6
    
    # Roll the die and print result
    result = roll_die(sides)
    print(result)

if __name__ == "__main__":
    main()

