
const EventEmitter = require('events');

// Create an event emitter
const button = new EventEmitter();

// Register click event
button.on('click', () => {
    console.log('Button clicked!');
});

// Register mouseover event
button.on('mouseover', () => {
    console.log('Mouse is over the button!');
});

// Register doubleclick event
button.on('doubleclick', () => {
    console.log('Button double-clicked!');
});

// Simulate DOM-like events
button.emit('mouseover');
button.emit('click');
button.emit('doubleclick');
