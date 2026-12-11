---
id: tp-palindromes
title: Palindromes
minutes: 20
video:
  url: https://www.youtube.com/watch?v=jJXJ16kPFWg
  start: 0
  note: "NeetCode solves Valid Palindrome. He shows a short version with a reversed copy first, then the two-pointer version that skips symbols. The two-pointer part is the one interviewers want."
---
## Why this matters

A palindrome reads the same forwards and backwards: "racecar", "level", and with spaces and punctuation ignored, "A man, a plan, a canal: Panama". Palindrome checks are common warm-up questions and they combine everything in this unit: pointers from both ends, plus skipping items that don't count.

## The big idea

Compare from both ends and walk inward. If any pair doesn't match, it's not a palindrome. If the pointers meet, it is.

When the problem says to **ignore** case and non-letter characters:

- Lower-case before comparing: `ch.lower()`.
- `ch.isalnum()` is True for letters and digits, False for spaces and punctuation.
- Before comparing, **skip** characters that don't count: move `left` right while `text[left]` isn't alphanumeric, and move `right` left the same way. Keep `left < right` in those inner loops so they can't run past each other.

The quick version, `cleaned == cleaned[::-1]`, is correct but builds two new strings (O(n) extra space). Two pointers check in place with O(1) extra space.

*Sa Taglish:* parehong binabasa mula sa dalawang dulo. Laktawan ang mga kuwit, espasyo at tuldok; mga letra at numero lang ang ikinukumpara.

## Picture it

Checking "racecar", one pair at a time:

```mermaid
flowchart TD
  %% tip A: Compare the outermost pair of letters.
  %% tip B: They matched, so move both pointers one step inward.
  %% tip C: Still matching.
  %% tip D: The pointers meet at the middle letter, which needs no partner.
  %% tip E: Every pair matched, so the word reads the same both ways.
  A["1st and 7th: r and r match"] --> B["2nd and 6th: a and a match"]
  B --> C["3rd and 5th: c and c match"]
  C --> D["4th is the middle e: pointers met"]
  D --> E["palindrome"]
```

## Watch it

He mentions a version that uses extra memory first. Listen for why the interviewer might not accept it.

## Step through it

Watch `left` skip the comma and the space before each comparison.

```python step
text = "No, on"
left, right = 0, len(text) - 1
result = True
while left < right:
    while left < right and not text[left].isalnum():
        left += 1
    while left < right and not text[right].isalnum():
        right -= 1
    if text[left].lower() != text[right].lower():
        result = False
        break
    left += 1
    right -= 1
print(result)
```

## Try it

What counts as alphanumeric? Try your own characters.

```python run
for ch in ["a", "Z", "7", " ", ",", ":", "!"]:
    print(repr(ch), ch.isalnum())

phrase = "Was it a car or a cat I saw?"
cleaned = "".join(ch.lower() for ch in phrase if ch.isalnum())
print(cleaned, cleaned == cleaned[::-1])
```

## Common mistakes

- **Forgetting `.lower()`.** "Aa" would fail.
- **Skipping loops without `left < right`.** On a string of only symbols, `left` runs off the end.
- **Comparing before skipping.** Skip first, then compare, then move both.
- **`text == text[::-1]` when symbols should be ignored.** Clean the text first, or use the pointer version.

## Cheat sheet

- Both ends; compare; move inward; stop at the first mismatch.
- Ignore symbols: skip while `not ch.isalnum()` (with `left < right` in the skip loop).
- Ignore case: compare `ch.lower()`.
- Two pointers: O(n) time, O(1) space. Cleaned copy: O(n) time, O(n) space.
