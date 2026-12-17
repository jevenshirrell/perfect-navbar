# Part 1: Planning

1. 
    - brand (site name and favicon)
    - items (the menu array)
    - align (left, right, or center)
    - position (top, left, or right)
    - sticky (css sticky, bool)
    - layout (horizontal or vertical)
2. App > Navbar > NavItem > SubMenu
3. Submenu, they don't change any functionality of its parents

# Part 3: Sub menus
|                           **Test**                           | **What I expected** | **What actually happened** |
|:------------------------------------------------------------:|:-------------------:|:--------------------------:|
| Click "Classes" twice                                        | Close then open     | Close then open            |
| Open one sub menu, then open a different one                 | Closes other        | Closes other               |
| Open a sub menu, press Escape                                | Closes              | Closes                     |
| Open a sub menu, click the page background                   | Closes              | Closes                     |
| Tab to a sub menu button with the keyboard only, press Enter | Opens               | Opens                      |
| Inspect the button in DevTools: does aria-expanded change?   | Yes                 | Yes                        |

# Part 4: Prove it's reuseable
2. Changed css styles to align text with align prop
3. They do not interfere with each other, they close regardless of where the opened one is. This is because the click is detected outside the dropdown, triggering the closing listener.