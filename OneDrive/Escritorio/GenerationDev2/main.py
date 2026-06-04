def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def multiply(a, b):
    return a * b

def divide(a, b):
   
    if b == 0:
        return "Error: no se puede dividir por cero."
    return a / b



num1 = float(input("Enter first number: "))
num2 = float(input("Enter second number: "))


resultado = add(num1, num2)


print(resultado)