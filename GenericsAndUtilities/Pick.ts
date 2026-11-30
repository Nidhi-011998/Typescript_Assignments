interface User {
    id: number;
    name: string;
    email: string;
    age: number;
}

type UserDetails = Pick<User, "name" | "email">;

const user: UserDetails = {
    name: "Nidhi",
    email: "nidhi@gmail.com"
};