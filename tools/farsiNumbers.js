export default function farsiNumbers(num) {
    let numArray = num.toString().split("");
    let finalNumber = "";

    for (let char of numArray) {
        switch (char) {
            case "0":
                char = "۰";
                break;
            case "1":
                char = "۱";
                break;
            case "2":
                char = "۲";
                break;
            case "3":
                char = "۳";
                break;
            case "4":
                char = "۴";
                break;
            case "5":
                char = "۵";
                break;
            case "6":
                char = "۶";
                break;
            case "7":
                char = "۷";
                break;
            case "8":
                char = "۸";
                break;
            case "9":
                char = "۹";
                break;
        }

        finalNumber += char;
    }

    return finalNumber;
}