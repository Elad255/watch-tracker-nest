class BankAccount:
    def __init__(self, owner):
        self.owner = owner
        self._balance = 0                  

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("Deposit must be positive")
        self._balance += amount

    def withdraw(self, amount):
        if amount > self._balance:
            raise ValueError("Insufficient funds")
        self._balance -= amount

    def get_balance(self):
        return self._balance


acc = BankAccount("Elad")
acc.deposit(100)
acc.withdraw(30)
print(acc.owner, acc.get_balance())

try:
    acc.withdraw(500)
except ValueError as e:
    print("Error:", e)

try:
    acc.deposit(-10)
except ValueError as e:
    print("Error:", e)

print(acc.get_balance())