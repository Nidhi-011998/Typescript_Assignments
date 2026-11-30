type UserRoles = Record<string, string>;

const roles: UserRoles = {
    admin: "Full Access",
    tester: "Testing Access",
    developer: "Development Access"
};



type TestStatus = Record<string, boolean>;

const testResults: TestStatus = {
    loginTest: true,
    logoutTest: false,
    signupTest: true
};