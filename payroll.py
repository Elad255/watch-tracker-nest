from abc import ABC, abstractmethod


class Employee(ABC):
    def __init__(self, name):
        self.name = name

    @abstractmethod
    def pay(self):
        pass


class FullTime(Employee):
    def __init__(self, name, salary):
        super().__init__(name)
        self.salary = salary

    def pay(self):
        return self.salary


class PartTime(Employee):
    def __init__(self, name, hourly_rate, hours):
        super().__init__(name)
        self.hourly_rate = hourly_rate
        self.set_hours(hours)            # goes through the rule, even at creation

    def set_hours(self, hours):
        if hours < 0:
            raise ValueError("Hours cannot be negative")
        self._hours = hours

    def pay(self):
        return self.hourly_rate * self._hours


class Manager(FullTime):
    def __init__(self, name, salary, bonus):
        super().__init__(name, salary)   # FullTime saves name and salary
        self.bonus = bonus

    def pay(self):
        return self.salary + self.bonus


class Company:
    def __init__(self, name):
        self.name = name
        self.employees = []

    def add_employee(self, employee):
        self.employees.append(employee)

    def total_payroll(self):
        total = 0
        for e in self.employees:
            total += e.pay()
        return total

    def report(self):
        for e in self.employees:
            print(e.name, e.pay())

class Intern(Employee):
    def __init__(self, name, stipend):
        super().__init__(name)
        self.stipend = stipend

    def pay(self):
        return self.stipend




company = Company("Acme")
company.add_employee(FullTime("Dana", 12000))
company.add_employee(PartTime("Avi", 50, 80))
company.add_employee(Manager("Rina", 15000, 3000))
company.add_employee(Intern("Noa", 3000))
company.report()
print("Total:", company.total_payroll())

try:
    PartTime("Tom", 50, -5)
except ValueError as e:
    print("Error:", e)

try:
    Employee("Ghost")
except TypeError as e:
    print("Error:", e)