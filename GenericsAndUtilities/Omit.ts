interface User {
    id: number;
    name: string;
    email: string;
    age: number;
}

type NewUser = Omit<User, "id">;

const user: NewUser = {
    name: "Nidhi",
    email: "nidhi@gmail.com",
    age: 28
};