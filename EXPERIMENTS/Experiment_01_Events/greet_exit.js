
const EventEmitter = require('events');

// Create an EventEmitter object
const eventEmitter = new EventEmitter();

// Register greet event
eventEmitter.on('greet', () => {
    console.log('Hello! Welcome to Node.js Events.');
});

// Register exit event
eventEmitter.on('exit', () => {
    console.log('Exit event triggered. Goodbye!');
});

// Trigger events
eventEmitter.emit('greet');
eventEmitter.emit('exit');
