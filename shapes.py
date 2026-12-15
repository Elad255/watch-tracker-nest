import math
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return math.pi * self.radius ** 2

shapes = [Rectangle(3, 4), Circle(1), Rectangle(2, 5)]
for s in shapes:
    print(type(s).__name__, round(s.area(), 2))

try:
    s = Shape()
except TypeError as e:
    print("Error:", e)