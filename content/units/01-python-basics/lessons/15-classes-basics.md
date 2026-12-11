---
id: py-classes
title: Classes basics
minutes: 25
video:
  url: https://www.youtube.com/watch?v=ZDa-Z5JzLYM
  start: 0
  note: "Corey builds an Employee class with __init__, attributes and methods. That's exactly what you need for linked lists and trees later."
---
## Why this matters

Linked lists, trees and graphs (Units 10–13) are built from small objects called **nodes**, and interview problems give them to you as classes. You don't need advanced object-oriented programming, just enough to read and write a simple class.

## The big idea

A **class** is a **blueprint**; an **object** (or *instance*) is a thing built from it. One house plan, many houses.

```python
class Dog:
    def __init__(self, name, age):
        self.name = name        # attributes: data each dog carries
        self.age = age

    def birthday(self):         # method: something a dog can do
        self.age += 1

    def describe(self):
        return f"{self.name} is {self.age}"

rex = Dog("Rex", 3)            # build an object
rex.birthday()
print(rex.describe())          # Rex is 4
```

- `__init__` runs automatically when you create an object. It sets up the starting attributes.
- `self` means **"this particular object"**. `self.age` is *this* dog's age. Every method's first parameter is `self`, but you don't pass it yourself: `rex.birthday()` fills it in.
- Read an attribute with a dot: `rex.name`.

**A preview of what's coming** (Unit 10):

```python
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None       # will point to another Node
```

## Picture it

```mermaid
flowchart LR
  %% tip C: A class describes what every object of this kind has and can do.
  %% tip A: One object made from the class, with its own name and age.
  %% tip B: Another object from the same class, with different values.
  C["class Dog<br/>(blueprint)"] --> A["rex<br/>name='Rex', age=3"]
  C --> B["bantay<br/>name='Bantay', age=5"]
```

## Watch it

Watch how `self` connects each method to the specific employee it's called on.

## Step through it

Watch the arrow enter `__init__` when the object is made, then enter `birthday`. The variables panel shows `self` while you're inside a method.

```python step
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def birthday(self):
        self.age += 1

rex = Dog("Rex", 3)
rex.birthday()
print(rex.name, rex.age)
```

## Try it

Add a second dog, and add a method `is_puppy` that returns `True` if age is under 2.

```python run
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def describe(self):
        return f"{self.name} is {self.age} years old"

bantay = Dog("Bantay", 5)
print(bantay.describe())
print(bantay.age * 7, "in dog years")
```

## Common mistakes

- **Forgetting `self` in the method definition.** `def birthday():` then `rex.birthday()` raises `TypeError: takes 0 positional arguments but 1 was given`.
- **Forgetting `self.` inside a method.** `age += 1` alone looks for a local variable and fails. Use `self.age`.
- **Misspelling `__init__`** (two underscores each side). Otherwise it never runs.
- **Calling the class without brackets.** `rex = Dog` gives you the blueprint, not an object.

## Cheat sheet

```python
class Name:
    def __init__(self, a):
        self.a = a
    def method(self):
        return self.a
```

- `obj = Name(5)` builds an object; `obj.a` reads; `obj.method()` calls.
- `self` = this object. First parameter of every method.
- Nodes for linked lists and trees are tiny classes like this.
