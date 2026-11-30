interface User {
    id: number;
    name: string;
    email: string;
    age: number;
}

const updateUser: Partial<User> = {
    name: "Nidhi"
};