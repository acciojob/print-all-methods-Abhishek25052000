function allMethods() {
    return Object.getOwnPropertyNames(Math)
        .filter(method => typeof Math[method] === "function")
        .join(", ");
}

console.log(allMethods());