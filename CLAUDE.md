# Elevator Saga

**The elevator programming game** - A browser-based JavaScript programming challenge where players control elevators using code.

## Overview

Elevator Saga is an interactive programming game where users write JavaScript algorithms to efficiently control elevators in a building. Players must transport people between floors while meeting various challenge constraints like time limits, maximum wait times, and move efficiency.

## Core Concept

Players write JavaScript code to control elevator behavior, implementing logic for:
- Picking up passengers from floors
- Deciding which floors to visit
- Managing multiple elevators
- Optimizing for different metrics (speed, efficiency, passenger satisfaction)

## Architecture

### Key Files
- `index.html` - Main game interface with CodeMirror editor
- `app.js` - Application initialization and editor setup
- `world.js` - World creation and simulation management
- `elevator.js` - Elevator physics and behavior
- `user.js` - Passenger logic and interactions
- `challenges.js` - Challenge definitions and victory conditions
- `floor.js` - Floor management and button states
- `presenters.js` - UI rendering and visual updates

### Game Engine
- **Physics**: Real elevator movement with acceleration/deceleration
- **Events**: Observable pattern for elevator/floor interactions
- **Simulation**: Time-stepped world updates at 60 FPS
- **Rendering**: HTML/CSS visualization with real-time updates

## Challenges

The game includes 18+ progressive challenges with varying difficulty:

1. **Basic challenges** (3-5 floors, 1 elevator)
   - Transport 15-23 people within 60 seconds
   
2. **Multi-elevator challenges** (4-8 floors, 2-4 elevators)
   - Coordinate multiple elevators efficiently
   - Transport 28-100 people with time/move constraints
   
3. **Advanced challenges** (9-21 floors, 5-8 elevators)
   - Complex passenger patterns
   - Strict wait time limits (14-21 seconds max)
   - Large-scale transportation (2675 people in 30 minutes)

### Victory Conditions
- **Time-based**: Transport X people within Y seconds
- **Wait-time based**: Keep max passenger wait under X seconds
- **Move-efficient**: Complete task in fewer than X elevator moves
- **Combined**: Multiple constraints simultaneously

## Programming Interface

### Elevator API
Players implement two main functions:

```javascript
{
    init: function(elevators, floors) {
        // Setup event handlers and initial logic
        elevator.on("idle", function() { /* ... */ });
        floor.on("up_button_pressed", function() { /* ... */ });
    },
    update: function(dt, elevators, floors) {
        // Optional real-time updates
    }
}
```

### Key Methods
- `elevator.goToFloor(n)` - Queue destination
- `elevator.on("idle", callback)` - Handle elevator events
- `floor.on("up_button_pressed", callback)` - Handle floor button presses
- `elevator.destinationQueue` - Access/modify destination list
- `elevator.loadFactor()` - Check passenger capacity

## Features

### Code Editor
- **CodeMirror integration** with JavaScript syntax highlighting
- **Auto-save** to localStorage
- **Smart indentation** and bracket matching
- **Reset/undo** functionality for experimentation

### Real-time Simulation
- **Variable time scale** (pause, 0.5x to 4x speed)
- **Live statistics**: transported count, wait times, moves
- **Visual feedback** with animated elevators and passengers

### Performance Metrics
- **Transported passengers** - Total people moved
- **Average/max wait time** - Passenger satisfaction metrics  
- **Moves count** - Elevator efficiency measurement
- **Elapsed time** - Challenge completion speed

## Technologies

- **Frontend**: HTML5, CSS3, JavaScript (ES5)
- **Editor**: CodeMirror for code editing
- **Libraries**: jQuery, Lodash, Riot.js for observables
- **Rendering**: Pure DOM manipulation and CSS animations
- **Storage**: localStorage for code persistence

## Development

### File Structure
```
├── index.html          # Main game page
├── app.js             # App initialization & editor
├── world.js           # Game world simulation  
├── elevator.js        # Elevator physics & logic
├── user.js           # Passenger behavior
├── challenges.js     # Challenge definitions
├── presenters.js     # UI rendering
├── style.css         # Game styling
├── libs/             # Third-party libraries
└── test/             # Unit tests
```

### Testing
- **Unit tests** using Jasmine framework
- **Performance tests** for algorithm evaluation
- **Challenge validation** system

## Game Mechanics

### Passenger Behavior
- **Random spawning** based on challenge spawn rate
- **Smart destinations** (ground floor bias, random upper floors)
- **Wait time tracking** for performance metrics
- **Visual representation** (male/female/child avatars)

### Elevator Physics
- **Realistic movement** with acceleration/deceleration curves
- **Capacity limits** (4-10 passengers depending on challenge)
- **Direction indicators** for passenger communication
- **Button states** tracking internal/external requests

### Scoring System
Each challenge has specific victory conditions combining:
- **Throughput**: Number of people transported
- **Efficiency**: Elevator moves used  
- **Service quality**: Maximum passenger wait times
- **Speed**: Total time to completion

This creates a rich optimization problem where players must balance competing objectives while managing multiple elevators in real-time scenarios.