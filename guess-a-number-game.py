import random
import time

# Points variable
points = 0


def guess_the_number():
    global points

    print("\033[36m*~~~~~~~~~~~~~~~~~~~~~~~~~~*")
    print("\033[36m❗️  2x release: 2x points ❗️")
    print("\033[36m*~~~~~~~~~~~~~~~~~~~~~~~~~~*")
    print("\033[36m\033[1mChoose a level:\033[0m")
    print("\033[33m0. Instructions\033[0m")
    print("\033[33m1. 1-100\033[0m 1pt.                   2x")
    print("\033[33m2. 1-1000\033[0m 5pt.                  2x")
    print("\033[33m3. 1-1000000\033[0m 10pt.              2x")

    print(f"\n\033[35mCurrent Points: {points}\033[0m")

    mode = input("\n\033[32mEnter mode (0/1/2/3): \033[0m").strip().lower()

    if mode in ["1", "easy", "1-100"]:
        max_number = 100
        max_attempts = 8
        reward = 2

    elif mode in ["0", "instructions", "help"]:
        print("\n\033[36m\033[1mInstructions:\033[0m")
        print(
            "\033[33mTry to guess the randomly generated number within the given attempts. "
            "After each guess, you'll receive feedback whether to guess higher or lower.\033[0m"
        )
        return

    elif mode in ["2", "medium", "1-1000"]:
        max_number = 1000
        max_attempts = 16
        reward = 10

    elif mode in ["3", "hard", "1-1000000"]:
        max_number = 1000000
        max_attempts = 35
        reward = 20

    else:
        print("\033[31mInvalid mode selected.\033[0m")
        return

    number = random.randint(1, max_number)
    attempts = 0

    print(
        f"\033[38;5;208mA random number from 1-{max_number} has been chosen, guess it.\033[0m"
    )

    print(
        f"\n\033[31m\033[1mYou get {max_attempts} attempts\033[0m"
    )

    while attempts < max_attempts:
        try:
            guess = input(
                f"\n\033[33mAttempt {attempts + 1}: Enter your guess:\033[32m \033[3m"
            ).strip().lower()

            # Quit option
            if guess in ["quit", "q", "exit"]:
                print("\033[31mYou quit the game.\033[0m")
                return "quit"

            # Restart option
            if guess in ["restart", "r"]:
                print("\033[36mRestarting game...\033[0m")
                return "restart"

            guess = int(guess)

            # Prevent guesses outside range
            if guess < 1 or guess > max_number:
                print(
                    f"\033[31mPlease enter a number between 1 and {max_number}.\033[0m"
                )
                continue

            attempts += 1

            if guess < number:
                print("\033[31m\033[1mHigher!\033[0m \033[31m⬆ Try again.")
                time.sleep(0.5)

            elif guess > number:
                print("\033[31m\033[1mLower!\033[0m \033[31m⬇ Try again.")
                time.sleep(0.5)

            else:
                points += reward

                print(
                    f"\033[32m\033[1mCongratulations!\033[0m "
                    f"\033[32mYou guessed it in \033[33m{attempts}\033[32m attempts."
                )

                print(
                    f"\033[35mYou earned {reward} points. "
                    f"Total points: {points}\033[0m"
                )

                return

        except ValueError:
            print("\033[31mInvalid input. Please enter a valid number.\033[0m")

    print(
        f"\033[31m\033[1m\033[3mGame Over!\033[0m "
        f"You've run out of attempts. "
        f"The number was \033[33m{number}\033[0m."
    )


while True:

    result = guess_the_number()

    if result == "quit":
        break

    elif result == "restart":
        continue

    again = input(
        "\n\033[36mPlay again? (yes/no): \033[0m"
    ).strip().lower()

    if again not in ["yes", "y"]:
        print(f"\n\033[35mFinal Points: {points}\033[0m")
        break
