const EventEmitter = require('events');
const event = new EventEmitter();

// Custom events
event.on('greet', () => {
    console.log("Hello!");
});

event.on('exit', () => {
    console.log("Goodbye!");
});

event.emit('greet');
event.emit('exit');

// Event loop
console.log("Start");

setTimeout(() => console.log("setTimeout"), 0);

setImmediate(() => console.log("setImmediate"));

process.nextTick(() => console.log("nextTick"));

console.log("End");