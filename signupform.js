const cleanText = (inputText) => {
    return inputText.trim();
};
const capitalizeText = (text) => {
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};
const formatDisplayName = (firstName, lastName) => {
    const cleanFirstName = cleanText(firstName);
    const cleanLastName = cleanText(lastName);

    const firstNameFormatted = capitalizeText(cleanFirstName);
    const lastNameFormatted = capitalizeText(cleanLastName);

    return `${firstNameFormatted} ${lastNameFormatted}`;
};
console.log(formatDisplayName("  Eswar  ", "  Saketh "));