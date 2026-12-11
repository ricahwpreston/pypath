---
id: rectangle-class
title: Rectangle class
difficulty: easy
pattern: python-basics
function: Rectangle
---
## Description

Write a class `Rectangle` that is created with a `width` and a `height`, and has:

- `area()`: returns width × height
- `perimeter()`: returns 2 × (width + height)
- `is_square()`: returns `True` if width equals height

## Examples

- `Rectangle(3, 4).area()` returns `12`
- `Rectangle(3, 4).perimeter()` returns `14`
- `Rectangle(5, 5).is_square()` returns `True`

## Starter

```python
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return 0

    def perimeter(self):
        return 0

    def is_square(self):
        return False
```

## Tests

```python
check(Rectangle(3, 4).area(), 12)
check(Rectangle(3, 4).perimeter(), 14)
check(Rectangle(3, 4).is_square(), False)
check(Rectangle(5, 5).is_square(), True)
check(Rectangle(0, 7).area(), 0)
check(Rectangle(1, 1).perimeter(), 4)
```

## Hints

1. Inside each method, read the sizes as `self.width` and `self.height`.
2. `is_square` can return a comparison directly: `return self.width == self.height`.

## Solution

```python
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

    def perimeter(self):
        return 2 * (self.width + self.height)

    def is_square(self):
        return self.width == self.height
```

## Explanation

`__init__` saves the sizes on the object, and every method reads them back through `self`. A comparison like `self.width == self.height` is already `True` or `False`, so you can return it directly instead of writing an if/else.

Time: O(1) for every method.
