const isEven = require("./modules/isEven");
const logger = require("./modules/logger");

logger.log("Demonstrating custom module reusability");

const testNumbers = [4,7,12,19,20];

testNumbers.forEach((num) => {
    const result = isEven(num);
    logger.log(`Is ${num} even? -> ${result}`);
})
