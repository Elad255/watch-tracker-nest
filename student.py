class Student:
    def __init__(self, name, grades):
        self.name = name
        self.grades = grades

    def average(self):
        return sum(self.grades) / len(self.grades)

    def passed(self):
        return self.average() > 50


dana = Student("Dana", [80, 90, 70])
print(dana.name, dana.average(), dana.passed())

avi = Student("Avi", [40, 55, 50])
print(avi.name, avi.average(), avi.passed())



class GradStudent(Student):
    def __init__(self, name, grades, thesis):
        super().__init__(name, grades)
        self.thesis = thesis

    def passed(self):
        return self.average() > 70


noa = GradStudent("Noa", [70, 65, 72], "Graph algorithms")
print(noa.name, noa.thesis, noa.average(), noa.passed())

dana = Student("Dana", [70, 65, 72])
print(dana.name, dana.average(), dana.passed())


class HonorsStudent(Student):
    def passed(self):
        return self.average() > 85

def report(students):
        for s in students:
            print(s.passed(), s.average())

group = [
        Student("Dana", [90, 88, 86]),
        GradStudent("Noa", [90, 88, 86], "Graph algorithms"),
        HonorsStudent("Lior", [90, 88, 86]),
        HonorsStudent("Tom", [80, 82, 84]),
    ]

report(group)