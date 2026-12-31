This is my productivity tracker app that tracks any goals the user sets. For example I would like to go to the gym 4 times a week so I will set that as my goal and the app will track how well I do over time. Every time I go to the gym I will input this into the app and I can see how I am doing this week compared to 4 weeks ago for example.

The goal of this is not to make another form of social media where people tend to show off what they are up to, which (in my personal opinion) can create feelings of vanity and jealousy in users. Comparison is the thief of joy after all. The goal of this app is to be focused around "you vs you" where you don't compare yourself to others but actually to your past self and try to better yourself without the reward of other people seeing it.

I am still in the very early stages of development with much to do, but the basic structure and functionality is starting to form and that excites me.


FIX:

.Keyboard that pops up for the adding goal section is numerical, should just be a normal keyboard

.Haptic feedback works, goal is added to all goals page immediately, but is not added to home page



To make this app I followed this tutorial for a calorie tracker app, modifying parts where needed: https://github.com/bradtraversy/macrozone/tree/master

Documentation that starts after I have completed tutorial:

Checkpoint one:

Successfully installed working app with EXTREMELY limited functionality onto my phone

##See attatched ss

Problems and their fixes:

.Add goal page is quite ugly because of lack of space for input prompts in boxes
-Split input boxes up further into rows to see how that looks

.Add goal page validates nearly nothing, only if a name and magnitude has been inputted, needs to validate much more such as if a number was inputted for magnitude, if week or day was inputted for Per
-Add if statements that give error message if invalid data type is inputted

.When adding progress there was an extremely large delay
-I was using "useEffect" instead of useFocusEffect"
-Once changed the progress updated immediately
-I think I should spend some time researching hooks in react

.The keyboards for unit and per are numerical when should be default
-Chenge the keyboard type for these containers

As the web version does not allow for some functionality to be implemented, I had to test some things on my phone (which took longer).

Things I need to test on my phone:

.Validation, all cases, for add goal
Works
.Add goal page aesthetic
Much better
.Keyboards are correct in add goal
Fixed
.Test properly that progress is updated immediately
Progress updates immediately

Checkpoint two:
Succesfully fixed: keyboards, validation issues, progress not updating, add goal aethetic

Problems and their fixes:

.Can't scroll to the bottom of pages ON PHONE to see all content, navigation bar is blocking it, fix using styling
-Fixed hopefully via adding padding to the bottom of all global containers, this should mean user has extra space to scroll so tabs bar floats on top of empty space
-Major error in initial atempt of fix, will lok ugly for all containers, instead I researched solutions to this problem and found contentContainerStyle={{ paddingBottom: x }} to fix the problem
-This worked perfectly

.Can't see the numerical progress on goals
-Hopefully the quick fix is the boxes are too small, I largely increased the space for numbering in the boxes, hoping that this is the quick fix
-This did fix problem, mostly, took a few iterations to get right

Other things I carried out during this iteration:

-Moved reminder toggle from home screen to the all goals screen

-Added alert when user wants to delete something, to ensure no accidental deletes

To Test on phone:
.Numbers appear on phone as expected nah
-After a few attempts this worked

.Can scroll and see all goals nah
-After a few different ways of approaching problem, this worked

.Delete alert yh this at least works
-This worked very well

Checkpoint three:
Succesfully fixed lots of UI issues and confirmation for delete button

Problems and their fixes:

.No spacing inbetween addprogress containers
-Fixed by adding a grid styling with gaps inbetween containers

Other things carried out during this checkpoint:

EDIT BUTTON??


TO DO:

--Fix problems

--Research hooks in react

-IN PROGRESS Add edit goal button So users can update and increase their goals, few things to think about, Should this turn previous periods where goal has been reached to a different colour? How to implement each way?

-Add calendar section So users can see progress over longer periods of time I think a touch and hold on home page would be nice, test touch and hold at some point

-Add share button So users can share a percentage of how close they were to hitting their goals without sharing their real progress

-Allow clipboard usage For user convenience

-Allow user to select colour themes I think red orange green is basic and slighly ugly to be honest Might be quite hard to implement, use of variables and large switch but surely can make neet using functions?

-Fix delay by passing progress through from homescreen instead of calling it loads of times in???

--Make the Per a selection, not an input, I don't know how to do without ruining previous code

Hooks:
Hooks allow you to use different React features from your components. There are built in hooks or you can combine them to create your own.

State hooks:
Lets components "remember" information like user input. Includes useState, useReducer and useOptimistic
useState declares a state variable that you can update directly.

Context hooks:
Lets a component receive information from distant parents without passing it as props.

Ref hooks:
Refs let a component hold some information that isn't used for rendering. Useful for when you need to work with non-react systems.
Includes useRef, useImperativeHandle

Effect hooks:
Effects let a component connect to and synchronize with external systems. This includes dealing with network, browser DOM, animations and other non-React code

Effects are an "escape hatch" from the React paradigm.