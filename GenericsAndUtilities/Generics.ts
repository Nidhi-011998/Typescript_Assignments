//Without Generics:
function getNumber(value: number): number {
    return value;
}

function getString(value: string): string {
    return value;
}


//With Generics:

function getValue<T>(value: T): T {
    return value;
}

console.log(getValue<number>(100));
console.log(getValue<string>("Hello"));
console.log(getValue<boolean>(true));