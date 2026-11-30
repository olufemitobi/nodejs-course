function getMonth(number){
    const month = [
        "January", 
        "february",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ]

    if(number >= 1 && number <= 12){
        return month[number - 1]
    } else {
        return "Invalid Input!"
    }
}
console.log(`The first month is: ${getMonth(1)}`);
console.log(`The third month is: ${getMonth(3)}`);
console.log(`The fourth month is: ${getMonth(4)}`);
// console.log(`The twentieth month is: ${getMonth(20)}`);              //INVALID INPUT!
module.exports = getMonth;