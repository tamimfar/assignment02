export interface userPayload {
    id: number;
    name: string;
    password: string;
    email: string;
    role?: userRole;
}
enum userRole {
    maintainer = 'maintainer',
    contributor = 'contributor'
}