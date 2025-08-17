# Elevator Saga Development Environment Setup

## Overview
This plan transforms the Elevator Saga game from using an in-browser CodeMirror editor with localStorage persistence to an external file-based development workflow with hot module reloading.

## Implementation Strategy

### Current Architecture
- Browser-based CodeMirror editor with JavaScript syntax highlighting
- Code persistence via localStorage
- Manual "Apply" button to reload code into game engine
- Static file serving from file system

### Target Architecture
- External `solution.js` file for elevator algorithms
- HTTP server with live reload capabilities
- Automatic code refresh when `solution.js` changes
- Simplified HTML interface focused on game visualization

## Changes Required

### 1. Package Management
- Initialize npm package with `package.json`
- Add `live-server` as development dependency
- Configure npm scripts for development workflow

### 2. Code Externalization
- Create `solution.js` containing elevator implementation
- Structure as JavaScript object with `init` and `update` functions
- Include default algorithm as starting point

### 3. HTML Modifications
- Add `<script src="solution.js"></script>` tag
- Remove CodeMirror CSS and JavaScript dependencies
- Remove editor textarea and control buttons
- Maintain game visualization and statistics

### 4. JavaScript Updates
- Modify `app.js` to load code from `window.elevatorSolution`
- Remove CodeMirror editor creation and localStorage logic
- Maintain existing world controller and challenge system
- Preserve error handling and code validation

### 5. Security Enhancement: Replace eval() Usage
- **Remove eval() calls** from code execution path
- **Direct function access** via `window.elevatorSolution` object
- **Safer code execution** without string evaluation
- **Maintain functionality** while improving security posture

#### Implementation Steps:
- Locate current `eval()` usage in app.js or world.js
- Replace with direct property access to `window.elevatorSolution`
- Ensure solution.js exports object with `init` and `update` functions
- Add proper error handling for missing or malformed solution object
- Test that all existing functionality works with direct execution

### 5. Development Workflow
- Use `live-server` to serve files on localhost
- Configure automatic browser refresh on file changes
- Enable real-time development iteration

## Setup Instructions

1. **Initialize Development Environment:**
   ```bash
   npm init -y
   npm install --save-dev live-server
   ```

2. **Start Development Server:**
   ```bash
   npm run dev
   ```

3. **Edit Code:**
   - Open `solution.js` in your preferred editor
   - Modify elevator algorithms
   - Save file to trigger automatic browser refresh

4. **Game Interface:**
   - Game loads automatically with code from `solution.js`
   - Use challenge controls to test different scenarios
   - Monitor statistics and performance metrics

## Benefits

### Developer Experience
- Use any code editor (VS Code, Sublime, Vim, etc.)
- Syntax highlighting and IntelliSense support
- Better code organization and structure
- Version control integration

### Performance
- Reduced browser memory usage (no CodeMirror)
- Faster page load times
- Streamlined game interface

### Collaboration
- Code files can be easily shared and versioned
- Multiple solution files for different strategies
- Better integration with Git workflows

## File Structure
```
elevator-saga-local/
├── package.json          # npm configuration
├── solution.js           # elevator algorithm implementation
├── index.html            # simplified game interface
├── app.js                # modified app logic
└── [existing game files] # unchanged core game files
```

## Compatibility
- Maintains all existing game functionality
- Preserves challenge system and scoring
- Compatible with all modern browsers
- No breaking changes to core game engine