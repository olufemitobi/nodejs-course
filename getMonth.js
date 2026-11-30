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

module.exports = getMonth;